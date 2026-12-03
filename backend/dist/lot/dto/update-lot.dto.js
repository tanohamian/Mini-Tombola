import { CreateLotDto } from './create-lot.dto.js';
import { PartialType } from '@nestjs/mapped-types';
export class UpdateLotDto extends PartialType(CreateLotDto) {
}
//# sourceMappingURL=update-lot.dto.js.map