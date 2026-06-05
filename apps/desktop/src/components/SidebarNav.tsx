import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Menu } from "antd";
import type { NavKey, UiLocale } from "../model";
import { createMenuItems, getDesktopText } from "../model";

export function SidebarNav({
  collapsed,
  nav,
  locale,
  onToggle,
  onChange
}: {
  collapsed: boolean;
  nav: NavKey;
  locale: UiLocale;
  onToggle: () => void;
  onChange: (key: NavKey) => void;
}) {
  const text = getDesktopText(locale);

  return (
    <aside className={`desktop-sidebar ${collapsed ? "collapsed" : "expanded"}`}>
      <Menu
        mode="inline"
        theme="dark"
        inlineCollapsed={collapsed}
        selectedKeys={[nav]}
        items={createMenuItems(locale)}
        onClick={(info) => onChange(info.key as NavKey)}
        className="desktop-nav-menu"
      />

      <div className="sidebar-footer">
        <Button
          className="sidebar-toggle-button"
          shape="circle"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggle}
          aria-label={text.toggleSidebar}
        />
      </div>
    </aside>
  );
}
