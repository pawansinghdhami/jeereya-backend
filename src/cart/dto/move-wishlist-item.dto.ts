import { IsInt, IsPositive } from 'class-validator';

export class MoveWishlistItemDto {
    @IsInt()
    @IsPositive()
    product_variant_id_num!: number;
}