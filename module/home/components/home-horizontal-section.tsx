import type { HomeAssetImage, HomeData, HomeHorizontalCard } from "../home.types";

function HorizontalImage({ image, className }: { image: HomeAssetImage; className: string }) {
  return (
    <img
      src={image.src}
      loading="lazy"
      sizes={image.sizes}
      srcSet={image.srcSet}
      alt={image.alt}
      className={className}
    />
  );
}

function HorizontalCard({ card }: { card: HomeHorizontalCard }) {
  return (
    <div className={`horizontal-item-w ${card.wrapperClass}`}>
      <div className={`horizontal-item-layout${card.layoutClass ? ` ${card.layoutClass}` : ""}`}>
        <div className={`eyebrow-w ${card.eyebrowClass}`}>
          <div split-text="lines" className="text-eyebrow">{card.title}</div>
        </div>
        <div className={`horizontal-item-img-w ${card.imageWrapClass}`}>
          <HorizontalImage image={card.image} className="image is-horizontal-scroll" />
        </div>
        {card.pill ? (
          <div data-hide="m" className="horizontal-item-pill-w">
            <div className="horizontal-item-pill">
              <div className="horizontal-pill-box is-side">
                <div className="horizontal-pill-text">{card.pill.number}</div>
              </div>
              <div className="horizontal-pill-box">
                <img src={card.pill.iconSrc} loading="lazy" alt="" className="horizontal-pill-icon" />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type HomeHorizontalSectionProps = {
  data: HomeData["horizontalSection"];
};

export function HomeHorizontalSection({ data }: HomeHorizontalSectionProps) {
  return (
    <section
      data-gl-change-to={data.track.glChangeTo}
      data-horizontal-section=""
      data-h-color-from={data.track.hColorFrom}
      data-h-color-to={data.track.hColorTo}
      data-gl-change-track=""
      data-gl-change-from={data.track.glChangeFrom}
      className="s is-horizontal-track"
    >
      <div className="c is-horiz-scroll">
        <div className="horizontal-pin-wrap">
          <div className="horizontal-pin-spacer">
            <div className="horizontal-pin-sticky">
              <div className="horizontal-track">
                <div className="horizontal-grid-col">
                  {data.topCards.map((card) => (
                    <HorizontalCard key={card.title} card={card} />
                  ))}
                </div>
                <div className="horizontal-grid-spacer" />
                <div className="horizontal-grid-col large-img is-home1">
                  <div className="horizontal-item-w is-text-callout callout-1">
                    <div className="horizontal-item-layout">
                      <div className="horizontal-item-text-layout">
                        <div split-text="lines" className="horizontal-item-text" dangerouslySetInnerHTML={{ __html: data.calloutOne.textHtml }} />
                        <div className="horizontal-rive-placeholder">
                          <img src={data.calloutOne.signature.src} loading="lazy" alt={data.calloutOne.signature.alt} className="image" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="horizontal-item-w is-home3">
                    <div className="horizontal-item-layout">
                      <div className={`eyebrow-w ${data.featureCard.eyebrowClass}`}>
                        <div split-text="lines" className="text-eyebrow">{data.featureCard.title}</div>
                      </div>
                      <div className={`horizontal-item-img-w ${data.featureCard.imageWrapClass}`}>
                        <HorizontalImage image={data.featureCard.image} className="image is-horizontal-scroll" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="horizontal-grid-spacer" />
                <div className="horizontal-grid-col is-home-flip neg-margin">
                  {data.midCards.map((card) => (
                    <HorizontalCard key={card.title} card={card} />
                  ))}
                </div>
                <div className="horizontal-grid-spacer half" />
                <div className="horizontal-grid-col">
                  <HorizontalCard card={data.lowerCards[0]} />
                </div>
                <div className="horizontal-grid-col">
                  <HorizontalCard card={data.lowerCards[1]} />
                </div>
                <div className="horizontal-grid-spacer half" />
                <div className="horizontal-grid-col">
                  <HorizontalCard card={data.lowerCards[2]} />
                  <div className="horizontal-item-w is-text-callout is-home-callout-2">
                    <div className="horizontal-item-layout">
                      <div className="horizontal-item-text-layout">
                        <div split-text="lines" className="horizontal-item-text c-dark-green-tint-1">{data.calloutTwo.text}</div>
                        <div className="horizontal-rive-placeholder">
                          <img src={data.calloutTwo.signature.src} loading="lazy" alt={data.calloutTwo.signature.alt} className="image" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="horizontal-grid-spacer" />
                <div className="horizontal-grid-col neg-margin">
                  {data.finalCards.map((card) => (
                    <HorizontalCard key={card.title} card={card} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-nav-theme-target="dark" className="sticky-track-theme-change" />
    </section>
  );
}
