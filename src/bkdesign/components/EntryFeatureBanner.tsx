type EntryFeatureBannerKind = 'skills' | 'connectors' | 'automations';

interface EntryFeatureBannerProps {
  kind: EntryFeatureBannerKind;
  title: string;
  description: string;
  imageSrc: string;
}

/**
 * 入口页共用的视觉介绍横幅。纯展示,不承载入口、状态或业务动作。
 */
export function EntryFeatureBanner({
  kind,
  title,
  description,
  imageSrc,
}: EntryFeatureBannerProps) {
  return (
    <section
      className={`bk-glass bk-glass--hue entry-feature-banner entry-feature-banner--${kind}`}
      data-testid={`entry-feature-banner-${kind}`}
      aria-label={title}
    >
      <div className="entry-feature-banner__copy">
        <h2 className="entry-feature-banner__title">{title}</h2>
        <p className="entry-feature-banner__description">{description}</p>
      </div>
      <img
        className="entry-feature-banner__illustration"
        src={imageSrc}
        alt=""
        aria-hidden="true"
      />
    </section>
  );
}
