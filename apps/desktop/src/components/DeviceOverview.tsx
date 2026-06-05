import { Tag } from "antd";
import type { DeviceModuleCard } from "@shared/contracts";
import type { UiLocale } from "../model";
import { getCardStatusLabel, getDesktopText, getStatusColor } from "../model";
import { DeviceGlyph } from "./DeviceGlyph";

export function DeviceOverview({
  cards,
  locale,
  onCardClick
}: {
  cards: DeviceModuleCard[];
  locale: UiLocale;
  onCardClick: (card: DeviceModuleCard) => void | Promise<void>;
}) {
  const text = getDesktopText(locale);

  return (
    <div className="cards-grid">
      {cards.map((card) => (
        <button
          key={card.id}
          type="button"
          className={`device-card accent-${card.accent} ${card.connectionState === "connected" ? "is-connected" : ""}`}
          onClick={() => void onCardClick(card)}
        >
          <div className="device-card-header">
            <div>
              <h3>{card.title}</h3>
              <p>{card.subtitle}</p>
            </div>
            <div className="card-status-block">
              <Tag color={getStatusColor(card.connectionState)}>{getCardStatusLabel(card, locale)}</Tag>
              <small>{card.targetName ?? text.clickToConnect}</small>
            </div>
          </div>

          <div className="device-visual-panel">
            <DeviceGlyph type={card.id} />
          </div>

          <div className="device-card-footer">
            <p>{card.description}</p>
            <div className="device-tag-row">
              {card.tags.map((tag) => (
                <Tag key={tag} bordered={false}>
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

