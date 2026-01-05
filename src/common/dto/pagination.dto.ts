import { IsOptional, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
    @ApiProperty({ required: false, default: 10, description: 'Limit the number of results' })
    @IsOptional()
    @IsPositive()
    @Type(() => Number)
    limit: number = 10;

    @ApiProperty({ required: false, default: 0, description: 'Offset/Skip the number of results' })
    @IsOptional()
    @Min(0)
    @Type(() => Number)
    offset: number = 0;
}
