export interface ImageProject {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  liveUrl: string;
}

export interface VideoProject {
  id: string;
  title: string;
  category: string;
  role: string;
  duration: string;
  year: string;
  aspect: string;
  camera: string;
  client: string;
  synopsis: string;
  poster: string;
  source: string;
  tags: string[];
}

export interface PortfolioContent {
  introVideoSrc: string;
  imageProjects: ImageProject[];
  videoProjects: VideoProject[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasStringFields(
  value: Record<string, unknown>,
  fields: string[]
): boolean {
  return fields.every((field) => typeof value[field] === "string");
}

function isImageProject(value: unknown): value is ImageProject {
  return (
    isRecord(value) &&
    hasStringFields(value, ["id", "title", "subtitle", "image", "liveUrl"])
  );
}

function isVideoProject(value: unknown): value is VideoProject {
  return (
    isRecord(value) &&
    hasStringFields(value, [
      "id",
      "title",
      "category",
      "role",
      "duration",
      "year",
      "aspect",
      "camera",
      "client",
      "synopsis",
      "poster",
      "source",
    ]) &&
    Array.isArray(value.tags) &&
    value.tags.every((tag) => typeof tag === "string")
  );
}

function isPortfolioContent(value: unknown): value is PortfolioContent {
  return (
    isRecord(value) &&
    typeof value.introVideoSrc === "string" &&
    Array.isArray(value.imageProjects) &&
    value.imageProjects.length > 0 &&
    value.imageProjects.every(isImageProject) &&
    value.imageProjects[value.imageProjects.length - 1].id === "video-works" &&
    new Set(value.imageProjects.map((project) => project.id)).size ===
      value.imageProjects.length &&
    Array.isArray(value.videoProjects) &&
    value.videoProjects.length > 0 &&
    value.videoProjects.every(isVideoProject) &&
    new Set(value.videoProjects.map((project) => project.id)).size ===
      value.videoProjects.length
  );
}

let portfolioContentRequest: Promise<PortfolioContent> | null = null;

export function loadPortfolioContent(): Promise<PortfolioContent> {
  if (!portfolioContentRequest) {
    portfolioContentRequest = fetch("/data/portfolio.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Portfolio data request failed with status ${response.status}`
          );
        }
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!isPortfolioContent(data)) {
          throw new Error("Portfolio data has an invalid format");
        }
        return data;
      })
      .catch((error: unknown) => {
        portfolioContentRequest = null;
        throw error;
      });
  }

  return portfolioContentRequest;
}
