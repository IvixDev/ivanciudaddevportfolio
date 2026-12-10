import { repositoryUrl, socialMediaLinks } from "../../content/layout.consts";

/** Enlaces reales que comparten los tres prototipos. */
export const agentPrUrl = `${repositoryUrl}/pull/20`;
export const linkedinUrl = socialMediaLinks.find((link) => link.name === "linkedin")?.href ?? "";
export const githubUrl = socialMediaLinks.find((link) => link.name === "github")?.href ?? "";
