import { Iran, type Province } from "provinces-and-cities";

export const provinces = Iran.main;

export const provinceOptions = (province: Province) => {
  return province.name;
};

export const getCityOptions = (provinceName: string) => {
  return (
    Iran.main.find((province) => province.name === provinceName)?.cities ?? []
  );
};
