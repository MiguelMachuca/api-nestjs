import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';
import { User } from '../../users/entities/user.entity';

interface JwtPayload {
    sub: string;
    email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private configService: ConfigService,
        private usersService: UsersService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || 'supersecretkey',
        });
    }

    async validate(payload: JwtPayload): Promise<User> {
        const { sub: id } = payload;
        const user = await this.usersService.findOne(id);
        if (!user) {
            throw new UnauthorizedException();
        }
        if (!user.isActive) {
            throw new UnauthorizedException('User is inactive');
        }
        return user;
    }
}
