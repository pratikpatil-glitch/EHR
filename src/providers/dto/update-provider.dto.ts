import { PartialType } from "@nestjs/mapped-types";
import { CreateProviderDto } from "./create-provider.dto.js";
import { from } from "rxjs";

export class UpdateProviderDto extends PartialType(CreateProviderDto) {}