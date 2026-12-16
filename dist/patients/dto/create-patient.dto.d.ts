declare enum Gender {
    MALE = "MALE",
    FEMALE = "FEMALE"
}
export declare class CreatePatientDto {
    firstName: string;
    lastName: string;
    DOB: string;
    gender: Gender;
    phone: string;
    email: string;
}
export {};
