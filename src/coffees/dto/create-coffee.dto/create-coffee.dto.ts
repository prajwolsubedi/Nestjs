import { IsString } from 'class-validator';

export class CreateCoffeeDto {
  //adding readonly so that we don't modify the payload types on our application.
  @IsString()
  readonly name: string;

  @IsString()
  readonly brand: string;

  @IsString({ each: true })
  readonly flavors: string[];
}
