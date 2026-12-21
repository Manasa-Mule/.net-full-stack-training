import { CanActivateFn } from '@angular/router';
import { Inject } from '@angular/core';
export const userAuthGuard: CanActivateFn = (route, state) => {
  const router=Inject(Router);
  const token=localStorage.getItem("token");
  const role=localStorage.getItem("role");
  const allowedRoles=route.data['role'] as string[]
  if(!token){
    return router.createUrlTree(["/login"]);

  }
  if (role && allowedRoles.includes(role)){
    return true;
  }
  return router.createUrlTree(["/unauthorized"]);
  return true;
};

