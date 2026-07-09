import { useTranslation } from "react-i18next";

// Every user-facing string is a managed Sonenta key rendered through t().
// This is the state the i18n CI check keeps a project in.
export function LoginForm() {
  const { t } = useTranslation("common");
  return (
    <form>
      <label>
        {t("email")}
        <input type="email" placeholder={t("email")} />
      </label>
      <button type="submit">{t("signIn")}</button>
      <p>{t("greeting", { name: "Ada" })}</p>
    </form>
  );
}
