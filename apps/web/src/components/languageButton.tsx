interface LanguageButtonProps {
  language: "es" | "en";
}

const LanguageButton = ({ language }: LanguageButtonProps) => {
  const changeLanguage = (newLocale: string) => {
    // Establecer la cookie con el nuevo idioma
    document.cookie = `locale=${newLocale}; path=/`;

    // Recargar la página
    window.location.reload();
  };

  return (
    <button onClick={() => changeLanguage(language)}>
      {`Cambiar a ${language}`}
    </button>
  );
};

export default LanguageButton;
