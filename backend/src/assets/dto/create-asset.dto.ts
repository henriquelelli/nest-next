import { IsString, IsNumber, IsNotEmpty, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAssetDto {
    @ApiProperty({ example: 'PETR4', description: 'Código do Ativo' })
    @IsString()
    @IsNotEmpty()
    symbol: string;

    @ApiProperty({ example: 100, description: 'Quantidade' })
    @IsNumber()
    amount: number;

    @ApiProperty({ example: 34.50, description: 'Preço unitário' })
    @IsNumber()
    @IsPositive()
    price: number;

    @ApiProperty({ example: 'STOCK', description: 'Tipo do ativo' })
    @IsString()
    type: string;
}