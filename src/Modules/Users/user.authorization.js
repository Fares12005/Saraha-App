import { role } from "../../DB/models/User.Model.js";
import { freezeAccountUser, freezeUser } from "./Users.service.js";


export const endPoints = {
    getProfail : [role.admin , role.user],
    freezeAccount : [role.admin , role.user],
    resortedAccount : [role.admin],
    freezeUser : [role.user],
    restoreUser : [role.user],
    Harddeled_user: [role.admin],
    updatepassword: [role.admin , role.user]
}