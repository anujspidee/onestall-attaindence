import { mysqlTable } from "drizzle-orm/mysql-core";


export const Employee = mysqlTable('employee',{
    id:int('id').primarykey(),
    name:varchar('name', {length: 255}).notNull(),
    email:varchar('email', {length: 255}).notNull(),
    password:varchar('password', {length: 255}).notNull(),

});

export const EmployeeDetails = mysqlTable('employee_details',{
    id:int('id').autoincrement().primarykey(),
    name:varchar('name',{length:20}).notNull(),
    email:varchar('email',{length:255}).notNull(),
    contact_number:int('contact_number',{length:10}).notNull(),
    address:varchar('address',{length:255}).notNull(),
})
