import { EnumRoles } from "./EnumRoles";

export interface Employee {
    id: number;
    userid: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    phone: string;
    mobile: string;
    role: EnumRoles;
    manager?: Employee;
}
