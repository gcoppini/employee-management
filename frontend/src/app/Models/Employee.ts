import { EnumRoles } from "./EnumRoles";

export interface Employee {
    id: number;
    userId: string;
    firstName: string;
    lastName: string;
    documentNumber: string,
    role: EnumRoles;
    manager?: Employee;
    dateOfBirth: Date;
    userName: string;
    email: string;
    phoneNumber: string;
}
