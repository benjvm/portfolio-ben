import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Github } from "lucide-react";
import { Sketch } from "./Sketch";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import internHubVideo from "@/assets/video_internhub.mp4";
import internHubImage1 from "@/assets/internhub_image_1.jpeg";
import internHubImage2 from "@/assets/internhub_image_2.jpeg";
import wtfoodVideo1 from "@/assets/WTFood_video_1.mp4";
import wtfoodVideo2 from "@/assets/WTFood_video_2.mp4";
import wtfoodImage1 from "@/assets/wtfood_image_1.png";
import wtfoodImage2 from "@/assets/wtfood_image_2.png";
import excellenceCertificate from "@/assets/excellence_certificate.png";
type ProjectMedia = {
  src: string;
  mediaKey: string;
  type: "image" | "video";
};

const projects = [
  {
    id: "internhub",
    githubUrl: "https://github.com/benjvm/InternHub",
    tech: ["React", "Firebase", "JavaScript", "Cloudinary"],
    media: [
      {
        type: "image",
        src: internHubImage1,
        mediaKey: "image1",
      },
      {
        type: "video",
        src: internHubVideo,
        mediaKey: "video1",
      },
      {
        type: "image",
        src: internHubImage2,
        mediaKey: "image2",
      },
    ] satisfies ProjectMedia[],
    certificate: excellenceCertificate,
  },
  {
    id: "wtfood",
    githubUrl: "https://github.com/benjvm/WTFood",
    tech: ["Flutter", "Dart", "Firebase", "AI"],
    media: [
      { type: "image", src: wtfoodImage1, mediaKey: "image1" },
      { type: "video", src: wtfoodVideo1, mediaKey: "video1" },
      {
        type: "video",
        src: wtfoodVideo2,
        mediaKey: "video2",
      },
      { type: "image", src: wtfoodImage2, mediaKey: "image2" },
    ] satisfies ProjectMedia[],
  },
];

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-title">
        {t("projects.label")} <Sketch kind="folder" />
      </h2>
      {projects.map((project) => (
        <article className="project-block" key={project.id}>
          <ProjectCarousel project={project} />
          <div className="project-copy">
            <div className="project-title">
              <h3>{t(`projects.items.${project.id}.name`)}</h3>
              <span>{t(`projects.items.${project.id}.type`)}</span>
            </div>
            <p>{t(`projects.items.${project.id}.description`)}</p>
            <ul>
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github size={16} /> {t("projects.viewOnGithub")} <ArrowUpRight size={15} />
              </a>
              {project.certificate && (
                <img
                  className="project-certificate"
                  src={project.certificate}
                  alt={t(`projects.items.${project.id}.certificateAlt`)}
                  width={100}
                  height={100}
                />
              )}
            </div>
          </div>
        </article>
      ))}
      <p className="upcoming">{t("projects.moreComingSoon")}</p>
    </section>
  );
}

function ProjectCarousel({ project }: { project: (typeof projects)[number] }) {
  const { t } = useTranslation();
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);
  const hasMultipleItems = project.media.length > 1;
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    const syncActiveMedia = () => setActiveMediaIndex(carouselApi.selectedScrollSnap());
    syncActiveMedia();
    carouselApi.on("select", syncActiveMedia);

    return () => {
      carouselApi.off("select", syncActiveMedia);
    };
  }, [carouselApi]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) {
        return;
      }

      if (visible && index === activeMediaIndex) {
        void video.play().catch((error) => {
          if (error.name === "NotAllowedError") video.controls = true;
        });
      } else {
        video.pause();
      }
    });
  }, [activeMediaIndex, visible]);

  useEffect(() => {
    if (
      !visible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !carouselApi ||
      !hasMultipleItems ||
      project.media[activeMediaIndex]?.type !== "image"
    ) {
      return;
    }

    const timer = window.setTimeout(() => carouselApi.scrollNext(), 3000);
    return () => window.clearTimeout(timer);
  }, [visible, activeMediaIndex, carouselApi, hasMultipleItems, project.media]);

  const mediaAlt = (mediaKey: string) => t(`projects.items.${project.id}.media.${mediaKey}`);

  return (
    <div ref={viewport} className="project-media">
      <Carousel
        opts={{ loop: hasMultipleItems }}
        setApi={setCarouselApi}
        className="w-full"
        aria-label={t("projects.carouselAria", { name: t(`projects.items.${project.id}.name`) })}
      >
        <CarouselContent className="ml-0">
          {project.media.map((media, index) => (
            <CarouselItem key={media.src} className="relative pl-0">
              {media.type === "video" ? (
                <video
                  preload="none"
                  muted
                  playsInline
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  onEnded={() => carouselApi?.scrollNext()}
                  className="aspect-[16/10] w-full object-cover"
                  aria-label={mediaAlt(media.mediaKey)}
                >
                  <source src={media.src} type="video/mp4" />
                  {t("projects.videoUnsupported")}
                </video>
              ) : (
                <img
                  src={media.src}
                  alt={mediaAlt(media.mediaKey)}
                  width={1408}
                  height={880}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition duration-700"
                />
              )}
            </CarouselItem>
          ))}
        </CarouselContent>
        {hasMultipleItems && (
          <>
            <CarouselPrevious
              aria-label={t("projects.previous")}
              className="left-4 border-border bg-background/90 hover:bg-background"
            />
            <CarouselNext
              aria-label={t("projects.next")}
              className="right-4 border-border bg-background/90 hover:bg-background"
            />
          </>
        )}
      </Carousel>
    </div>
  );
}
