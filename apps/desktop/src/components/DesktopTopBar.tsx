import { BgColorsOutlined, GlobalOutlined } from "@ant-design/icons";
import { Button, Segmented } from "antd";
import type { UiLocale } from "../model";
import { getDesktopText } from "../model";

export function DesktopTopBar({
  locale,
  onChangeLocale,
  isDark,
  onToggleTheme
}: {
  locale: UiLocale;
  onChangeLocale: (value: UiLocale) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const text = getDesktopText(locale);

  return (
    <header className="desktop-topbar">
      <div>
        <h1>{text.appName}</h1>
        <p>{text.appSubtitle}</p>
      </div>

      <div className="desktop-topbar-actions">
        <Button shape="circle" icon={<GlobalOutlined />} />
        <Segmented
          value={locale}
          onChange={(value) => onChangeLocale(value as UiLocale)}
          options={[
            { label: text.chinese, value: "zh" },
            { label: text.english, value: "en" }
          ]}
        />
        <Button icon={<BgColorsOutlined />} onClick={onToggleTheme}>
          {isDark ? text.dark : text.light}
        </Button>
        <div className="desktop-userbox">
          <span className="desktop-avatar">A</span>
          <span>{text.adminUser}</span>
        </div>
      </div>
    </header>
  );
}

