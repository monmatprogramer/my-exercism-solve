class QueryBuild {
  where(field: string, value: any) {
    console.log(field, value);
    return this;
  }
}
