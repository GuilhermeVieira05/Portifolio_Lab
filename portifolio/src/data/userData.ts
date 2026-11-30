import type { User } from "../Types/userType";
import userJson from "./json/user.json";
import profileImg from "../assets/eu.png";
import curriculoPt from "../assets/curriculo.pdf";
import curriculoEn from "../assets/curriculo-en.pdf";

export const userData: User = {
  ...userJson,
  img: profileImg,
  curriculo: { pt: curriculoPt, en: curriculoEn },
};
