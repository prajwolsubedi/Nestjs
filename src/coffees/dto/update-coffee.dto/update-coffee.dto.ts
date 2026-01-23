import { PartialType } from '@nestjs/mapped-types';
import { CreateCoffeeDto } from '../create-coffee.dto/create-coffee.dto';

//PartialType is returning us a class type passed into the function while setting all of it's property set to optional and it also inherits all the validation rules applied via decorates, as well as single addtional validation rule i.e optional rule on the fly.
export class UpdateCoffeeDto extends PartialType(CreateCoffeeDto) {}
