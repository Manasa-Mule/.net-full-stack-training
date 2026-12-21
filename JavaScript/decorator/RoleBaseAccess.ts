function Role(role:string){
    return function(target:Function){
        console.log("Class:",target);
        console.log("Required Rolle",role);
    }
}
@Role("admin")
export class AdminDashBoard{
    display(){
        console.log("Welcome to Admin DashBoard");
    
    }
}
@Role("user")
export class UserDashBoard{
    display(){
        console.log("Welcome to User DashBoard");
    }
}