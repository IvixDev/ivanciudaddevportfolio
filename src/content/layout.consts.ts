export const socialMediaLinks = [
  { href: "https://www.linkedin.com/in/iv%C3%A1n-ciudad-espinar-2195191b2/", name: "linkedin", ariaLabel: "LinkedIn" },
  { href: "mailto:ivanciudad98@gmail.com", name: "gmail", ariaLabel: "Email" },
  { href: "https://github.com/IvixDev", name: "github", ariaLabel: "GitHub" },
]

export const repositoryUrl = "https://github.com/IvixDev/ivanciudaddevportfolio";

export const headerLinks = [
  { tKey: "home" },
  { tKey: "projects" },
  { tKey: "career" },
  { tKey: "about" },
] as const

export const footerLinks = [
  { tKey: "projects" },
  { tKey: "career" },
  { tKey: "about" },
] as const

export const linkedinUrl = socialMediaLinks.find((link) => link.name === "linkedin")?.href ?? "";
export const githubUrl = socialMediaLinks.find((link) => link.name === "github")?.href ?? "";

/** Proveedores de modelos con los que trabajo (nombres propios: iguales en los dos idiomas). */
export const providers = ["Claude", "Gemini", "GPT"];

export const aiLinks = {
  omp: "https://omp.sh/",
  orca: "https://orca.dev/",
};
