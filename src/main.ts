type Users = {
  name: string;
  sayHello: () => void;
};
//---------
// type generic
//--------
// T must be compatible with string type
// 'extends' is constraint
function getValue<T extends string>(value: T): T {
  return value;
}
function getName<T extends { name: string }>(user: T) {
  return user.name;
}
function showId<T extends { id: number }>(item: T) {
  console.log(item.id);
}
function greetUser<T extends { sayHello: () => void }>(user: T) {
  user.sayHello();
}
function add(a: number, b: number) {
  return a + b;
}
function showNumbers(...args: number[]) {
  console.log(args);
}

function showValues(...args: any[]) {}
class QueryBuilder {
  where(field: string, value: any) {
    console.log(field, value);
    return this;
  }
}
function applyTenantUserFilters<T extends { where: (...args: any[]) => T }>(
  query: T,
): T {
  query.where("tenantId", 100);
  query.where("active", true);
  return query;
}

type TenantUserListFilters = {
  limit: number;
  offset: number;
  search?: string;
  role?: "ADMIN" | "TENANT"; // if not both role, it will "all"
  hasUnit?: boolean;
  sortBy: "name" | "email" | "role" | "createdAt" | "updatedAt";
  sortOrder: "asc" | "desc";
};
function filters(extra: Partial<TenantUserListFilters>): TenantUserListFilters {
  const result = { ...extra };
  console.log(result);
  return {
    limit: 20,
    offset: 0,
    sortBy: "createdAt",
    sortOrder: "asc",
    ...result,
  };
}
function main() {
  const r = filters({ role: "ADMIN", search: "Mon", hasUnit: false });
  console.log(r);
}

main();
