import { EnumRoles } from "./EnumRoles";

export interface Employee {
    id: number;
    userid: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    phone: string;
    mobile: string;
    documentNumber: string,
    role: EnumRoles;
    manager?: Employee;
}
