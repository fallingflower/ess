import type { MenuProps } from "antd";
import { AppstoreOutlined, CloudOutlined, ToolOutlined } from "@ant-design/icons";
import { getDesktopText } from "./text";
import type { UiLocale } from "./types";

export function createMenuItems(locale: UiLocale): MenuProps["items"] {
  const text = getDesktopText(locale);
  return [
    { key: "overview", icon: <AppstoreOutlined />, label: text.navOverview },
    { key: "workspace", icon: <ToolOutlined />, label: text.navWorkspace },
    { key: "cloud", icon: <CloudOutlined />, label: text.navCloud }
  ];
}
