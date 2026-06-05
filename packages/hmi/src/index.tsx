import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type {
  AppEntry,
  AutoTestItem,
  ClusterNode,
  Locale,
  LocalEmsMetric,
  LocalEmsPoint,
  PlatformMode,
  PlatformSummary,
  ThemeMode,
  UserRole
} from "@shared/contracts";
import {
  activityRecords,
  agentStatusRecords,
  alarmRecords,
  autoTestItems,
  clusterNodes,
  deviceRecords,
  featureCards,
  localeLabels,
  localEmsMetrics,
  localEmsPoints,
  parameterGroups,
  projectRecords,
  siteRecords,
  userRecords,
  versionRecords
} from "@shared/contracts";

export interface HmiAppProps {
  shellLabel: string;
  releaseChannel: string;
  summary: PlatformSummary | null;
  mode: PlatformMode;
}

type DomainKey = "cloud" | "toolkit";
type ModuleKey = "localems" | "bms" | "pcs" | "cloud";
type ViewKey = string;

interface MenuItem {
  key: ViewKey;
  label: string;
  description: string;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

interface MenuDomain {
  title: string;
  modules: Record<ModuleKey, MenuGroup>;
}

interface LocalizedText {
  zh: string;
  en: string;
}

const cloudDomain: MenuDomain = {
  title: "云端入口",
  modules: {
    cloud: {
      title: "云平台管理",
      items: [
        { key: "portal", label: "门户首页", description: "项目、站点与入口总览" },
        { key: "projects", label: "项目管理", description: "项目、站点、交付范围" },
        { key: "sites", label: "站点中心", description: "厂站、设备树、同步状态" },
        { key: "users", label: "用户权限", description: "用户、组织、角色、权限" },
        { key: "versions", label: "版本中心", description: "桌面、门户、Agent、固件" },
        { key: "logs", label: "日志消息", description: "审计、告警、消息中心" }
      ]
    },
    localems: {
      title: "LocalEMS 入口",
      items: [{ key: "localems", label: "LocalEMS 工作台", description: "现场运维主入口" }]
    },
    pcs: {
      title: "PCS 入口",
      items: [{ key: "pcs", label: "PCS 菜单骨架", description: "基础跳转，占位页面" }]
    },
    bms: {
      title: "BMS 入口",
      items: [{ key: "bms", label: "BMS 菜单骨架", description: "基础跳转，占位页面" }]
    }
  }
};

const toolkitDomain: MenuDomain = {
  title: "工具集",
  modules: {
    localems: {
      title: "LocalEMS",
      items: [
        { key: "localems-overview", label: "概览", description: "系统状态与核心指标" },
        { key: "localems-status", label: "状态", description: "测点只读、设备树、实时数据" },
        { key: "localems-config", label: "配置", description: "在线编辑与批量下发" },
        { key: "localems-debug", label: "调试", description: "调试运维、日志、IO、升级" },
        { key: "localems-automation", label: "自动测试", description: "单步/自动/重置" },
        { key: "localems-cluster", label: "主从集群", description: "主从配置与数据源区分" },
        { key: "localems-import", label: "导入导出", description: "YAML/CSV 配置管理" },
        { key: "localems-custom", label: "自定义测点", description: "轻量化组态列表" }
      ]
    },
    bms: {
      title: "BMS",
      items: [{ key: "pcs", label: "BMS 入口", description: "基础跳转，占位页面" }]
    },
    pcs: {
      title: "PCS",
      items: [{ key: "bms", label: "PCS 入口", description: "基础跳转，占位页面" }]
    },
    cloud: {
      title: "云端入口",
      items: [
        { key: "portal", label: "门户首页", description: "项目、站点入口总览" },
        { key: "projects", label: "项目中心", description: "项目管理与交付范围" },
        { key: "sites", label: "站点中心", description: "站点与设备在线情况" }
      ]
    }
  }
};

const moduleMap: Record<string, { title: LocalizedText; items: MenuItem[] }> = {
  cloud: {
    title: { zh: "云平台管理", en: "Cloud Management" },
    items: cloudDomain.modules.cloud.items
  },
  localems: {
    title: { zh: "LocalEMS", en: "LocalEMS" },
    items: toolkitDomain.modules.localems.items
  },
  bms: {
    title: { zh: "BMS", en: "BMS" },
    items: toolkitDomain.modules.bms.items
  },
  pcs: {
    title: { zh: "PCS", en: "PCS" },
    items: toolkitDomain.modules.pcs.items
  }
};

function T({ locale, zh, en }: { locale: Locale; zh: string; en?: string }) {
  return <>{locale === "zh-CN" ? zh : en ?? zh}</>;
}

function LoginScreen({
  onEnter,
  shellLabel,
  locale
}: {
  onEnter: () => void;
  shellLabel: string;
  locale: Locale;
}) {
  return (
    <section className="login-shell">
      <div className="login-backdrop" />
      <div className="login-rail">
        <span>01 云端平台</span>
        <span>02 桌面工具盒</span>
        <span>03 独立 Agent</span>
      </div>
      <main className="login-stage">
        <section className="login-copy">
          <p className="eyebrow">ESS Unified HMI</p>
          <h1>
            {locale === "zh-CN" ? "统一储能上位机平台" : "Unified ESS HMI Platform"}
          </h1>
          <p>
            {locale === "zh-CN"
              ? "云端门户提供登录后的项目、站点、权限、版本与消息入口。桌面工具盒按业务域组织菜单，先选 LocalEMS / BMS / PCS，再进入对应功能。"
              : "The cloud portal provides project, site, permission, version and message access after login. The desktop toolbox is organized by business domain, starting from LocalEMS / BMS / PCS."}
          </p>
          <div className="login-proof">
            <span>React</span>
            <span>Electron</span>
            <span>Node</span>
            <span>Agent Ready</span>
          </div>
        </section>

        <section className="login-card">
          <p className="eyebrow">{shellLabel}</p>
          <h2>{locale === "zh-CN" ? "账号登录" : "Sign In"}</h2>
          <label className="form-field">
            <span>{locale === "zh-CN" ? "账号" : "Username"}</span>
            <input defaultValue="admin" />
          </label>
          <label className="form-field">
            <span>{locale === "zh-CN" ? "密码" : "Password"}</span>
            <input type="password" defaultValue="123456" />
          </label>
          <button className="primary-button" onClick={onEnter}>
            {locale === "zh-CN" ? "进入平台" : "Enter Platform"}
          </button>
          <p className="muted">
            {locale === "zh-CN"
              ? "当前为产品骨架阶段，登录后进入云端门户或统一桌面工作台。"
              : "This is the product scaffold stage. After login you enter the cloud portal or unified desktop workspace."}
          </p>
        </section>
      </main>
    </section>
  );
}

function Badge({ tone, children }: { tone: string; children: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function SectionCard({
  eyebrow,
  title,
  children,
  actions
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="surface-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

function DataTable({
  columns,
  rows
}: {
  columns: string[];
  rows: Array<Array<string | number | ReactNode>>;
}) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function OverviewPanel({ mode, locale }: { mode: PlatformMode; locale: Locale }) {
  return (
    <div className="page-stack">
      <SectionCard
        eyebrow={mode === "web" ? "Cloud Portal" : "Desktop Toolbox"}
        title={mode === "web" ? "云端项目与站点入口" : "现场统一工具盒"}
        actions={<button className="ghost-button">{locale === "zh-CN" ? "查看平台方案" : "View Plan"}</button>}
      >
        <p className="muted compact-lead">
          {locale === "zh-CN"
            ? mode === "web"
              ? "登录后统一进入项目、站点、权限、版本与消息中心，桌面工具盒与边端 Agent 数据回流到云端沉淀。"
              : "现场人员从 LocalEMS 入口进入实时监控、参数配置、历史查询、调试运维与 Agent 状态。"
            : mode === "web"
              ? "After login, users enter the project, site, permission, version and message center. Desktop and Agent data flow back to the cloud."
              : "Field users enter real-time monitoring, parameter setup, history, debug operations and Agent status from LocalEMS."}
        </p>
      </SectionCard>

      <section className="stat-grid compact-grid">
        {featureCards.map((card) => (
          <article className="stat-card" key={card.title}>
            <span>{card.title}</span>
            <strong>{card.value}</strong>
            <p>{card.description}</p>
          </article>
        ))}
      </section>

      <div className="two-column compact-grid">
        <SectionCard eyebrow={locale === "zh-CN" ? "最近动态" : "Recent Activity"} title={locale === "zh-CN" ? "最近动态" : "Recent Activity"}>
          <div className="activity-list">
            {activityRecords.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <span className={`activity-dot activity-${activity.kind}`} />
                <div>
                  <strong>{activity.title}</strong>
                  <p>{activity.detail}</p>
                </div>
                <em>{activity.time}</em>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard eyebrow={locale === "zh-CN" ? "产品边界" : "Boundary"} title={locale === "zh-CN" ? "产品边界" : "Boundary"}>
          <ul className="scope-list">
            <li>{locale === "zh-CN" ? "云端：项目、站点、用户、权限、版本、日志、消息" : "Cloud: projects, sites, users, permissions, versions, logs and messages"}</li>
            <li>{locale === "zh-CN" ? "桌面：LocalEMS 现场运维、参数、控制、调试" : "Desktop: LocalEMS field operations, parameters, control and debugging"}</li>
            <li>{locale === "zh-CN" ? "Agent：协议适配、采集、缓存、升级、诊断" : "Agent: protocol adaption, acquisition, cache, upgrade and diagnostics"}</li>
            <li>{locale === "zh-CN" ? "PCS/BMS：一期保留入口和菜单，不做业务实现" : "PCS/BMS: entries and menus reserved, no business implementation yet"}</li>
          </ul>
        </SectionCard>
      </div>
    </div>
  );
}

function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "项目治理" : "Project Governance"}
      title={locale === "zh-CN" ? "项目管理" : "Project Management"}
      actions={<button className="primary-button small">{locale === "zh-CN" ? "新建项目" : "New Project"}</button>}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "项目" : "Project", locale === "zh-CN" ? "负责人" : "Owner", locale === "zh-CN" ? "站点数" : "Sites", locale === "zh-CN" ? "状态" : "Status", locale === "zh-CN" ? "版本" : "Version", locale === "zh-CN" ? "更新时间" : "Updated"]}
        rows={projectRecords.map((project) => [
          project.name,
          project.owner,
          project.sites,
          <Badge tone={project.status}>{project.status}</Badge>,
          project.version,
          project.updatedAt
        ])}
      />
    </SectionCard>
  );
}

function SitesPage({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "站点中心" : "Site Hub"}
      title={locale === "zh-CN" ? "站点中心" : "Site Hub"}
      actions={<button className="ghost-button">{locale === "zh-CN" ? "同步站点" : "Sync Sites"}</button>}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "站点" : "Site", locale === "zh-CN" ? "编码" : "Code", locale === "zh-CN" ? "区域" : "Region", locale === "zh-CN" ? "状态" : "Status", locale === "zh-CN" ? "设备数" : "Devices", locale === "zh-CN" ? "最后同步" : "Last Sync"]}
        rows={siteRecords.map((site) => [
          site.name,
          site.code,
          site.region,
          <Badge tone={site.status}>{site.status}</Badge>,
          site.devices,
          site.lastSync
        ])}
      />
    </SectionCard>
  );
}

function UsersPage({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "访问控制" : "Access Control"}
      title={locale === "zh-CN" ? "用户权限" : "Users & Roles"}
      actions={<button className="primary-button small">{locale === "zh-CN" ? "新增用户" : "Add User"}</button>}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "用户" : "User", locale === "zh-CN" ? "角色" : "Role", locale === "zh-CN" ? "部门" : "Department", locale === "zh-CN" ? "状态" : "Status"]}
        rows={userRecords.map((user) => [
          user.name,
          user.role,
          user.department,
          <Badge tone={user.status}>{user.status}</Badge>
        ])}
      />
    </SectionCard>
  );
}

function VersionsPage({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "版本中心" : "Release Center"}
      title={locale === "zh-CN" ? "版本中心" : "Release Center"}
      actions={<button className="primary-button small">{locale === "zh-CN" ? "上传版本" : "Upload"}</button>}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "版本" : "Version", locale === "zh-CN" ? "范围" : "Scope", locale === "zh-CN" ? "阶段" : "Stage", locale === "zh-CN" ? "目标" : "Target", locale === "zh-CN" ? "日期" : "Date"]}
        rows={versionRecords.map((version) => [
          version.name,
          version.scope,
          <Badge tone={version.stage}>{version.stage}</Badge>,
          version.target,
          version.date
        ])}
      />
    </SectionCard>
  );
}

function LocalEmsOverview({ locale }: { locale: Locale }) {
  return (
    <div className="page-stack">
      <section className="metric-grid">
        {localEmsMetrics.map((metric) => (
          <article className="metric-card" key={metric.key}>
            <span>{locale === "zh-CN" ? metric.labelZh : metric.labelEn}</span>
            <strong>{metric.value}</strong>
            {metric.unit ? <em>{metric.unit}</em> : null}
          </article>
        ))}
      </section>

      <section className="two-column">
        <SectionCard eyebrow={locale === "zh-CN" ? "实时监控" : "Realtime"} title={locale === "zh-CN" ? "系统监控核心" : "System Core"}>
          <DataTable
            columns={[locale === "zh-CN" ? "测点" : "Point", locale === "zh-CN" ? "描述" : "Description", locale === "zh-CN" ? "原始值" : "Raw", locale === "zh-CN" ? "显示值" : "Display"]}
            rows={localEmsPoints
              .filter((point) => point.category === "status")
              .map((point) => [point.name, point.description, point.rawValue, point.displayValue])}
          />
        </SectionCard>
        <SectionCard eyebrow={locale === "zh-CN" ? "告警" : "Alarm"} title={locale === "zh-CN" ? "实时故障告警" : "Live Alarms"}>
          <div className="activity-list">
            {alarmRecords.map((alarm) => (
              <div className="activity-item" key={alarm.id}>
                <span className={`activity-dot activity-${alarm.level === "critical" ? "alarm" : alarm.level === "major" ? "version" : "site"}`} />
                <div>
                  <strong>{alarm.title}</strong>
                  <p>{alarm.source}</p>
                </div>
                <em>{alarm.time}</em>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}

function LocalEmsStatus({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "状态页面" : "Status"}
      title={locale === "zh-CN" ? "状态页面" : "Status"}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "名称" : "Name", locale === "zh-CN" ? "描述" : "Description", locale === "zh-CN" ? "原始值" : "Raw", locale === "zh-CN" ? "显示值" : "Display", locale === "zh-CN" ? "分类" : "Category"]}
        rows={localEmsPoints.map((point) => [
          point.name,
          point.description,
          point.rawValue,
          point.displayValue,
          point.category
        ])}
      />
    </SectionCard>
  );
}

function LocalEmsConfig({ locale }: { locale: Locale }) {
  return (
    <div className="page-stack">
      <SectionCard
        eyebrow={locale === "zh-CN" ? "配置页面" : "Config"}
        title={locale === "zh-CN" ? "配置页面" : "Config"}
        actions={<button className="primary-button small">{locale === "zh-CN" ? "批量下发" : "Batch Push"}</button>}
      >
        <div className="two-column">
          {parameterGroups.map((group) => (
            <article className="sub-card" key={group.id}>
              <h4>{group.title}</h4>
              <p className="muted">{group.description}</p>
              <div className="param-stack">
                {group.items.map((item) => (
                  <label className="param-row" key={item.key}>
                    <span>{item.label}</span>
                    <div>
                      <input defaultValue={item.value} />
                      {item.unit ? <em>{item.unit}</em> : null}
                    </div>
                  </label>
                ))}
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
      <SectionCard
        eyebrow={locale === "zh-CN" ? "批量配置管理" : "Bulk Config"}
        title={locale === "zh-CN" ? "批量配置管理" : "Bulk Config"}
      >
        <div className="file-grid">
          <div className="file-chip">YAML 导入</div>
          <div className="file-chip">YAML 导出</div>
          <div className="file-chip">模板留存</div>
          <div className="file-chip">多测点下发</div>
        </div>
      </SectionCard>
    </div>
  );
}

function LocalEmsDebug({ locale }: { locale: Locale }) {
  return (
    <div className="page-stack">
      <section className="debug-grid">
        {[
          locale === "zh-CN" ? "启动 / 停止" : "Start / Stop",
          locale === "zh-CN" ? "日志查看" : "Logs",
          locale === "zh-CN" ? "故障示波" : "Fault Scope",
          locale === "zh-CN" ? "固件升级" : "Firmware Update",
          locale === "zh-CN" ? "IO 调试" : "IO Debug",
          locale === "zh-CN" ? "参数下发" : "Push Config"
        ].map((item) => (
          <SectionCard key={item} eyebrow={locale === "zh-CN" ? "调试运维" : "Debug Ops"} title={item}>
            <p className="muted">
              {locale === "zh-CN"
                ? "调试运维能力入口，后续接入 Agent 实际命令。"
                : "Debug operation entry. Real Agent commands will be connected later."}
            </p>
            <button className="ghost-button">{locale === "zh-CN" ? "进入" : "Open"}</button>
          </SectionCard>
        ))}
      </section>
    </div>
  );
}

function LocalEmsAutomation({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "自动化测试" : "Automation"}
      title={locale === "zh-CN" ? "自动化测试" : "Automation"}
      actions={
        <>
          <button className="ghost-button">{locale === "zh-CN" ? "单步测试" : "Single Step"}</button>
          <button className="primary-button small">{locale === "zh-CN" ? "全自动测试" : "Auto Run"}</button>
        </>
      }
    >
      <div className="activity-list">
        {autoTestItems.map((item) => (
          <div className="activity-item" key={item.name}>
            <span className={`activity-dot activity-${item.result === "pass" ? "version" : item.result === "fail" ? "alarm" : "site"}`} />
            <div>
              <strong>{item.name}</strong>
              <p>{item.detail}</p>
            </div>
            <em>{item.result}</em>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function LocalEmsCluster({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "主从集群" : "Cluster"}
      title={locale === "zh-CN" ? "主从集群管理" : "Master-Slave Cluster"}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "节点" : "Node", locale === "zh-CN" ? "角色" : "Role", "IP", locale === "zh-CN" ? "状态" : "Status"]}
        rows={clusterNodes.map((node) => [
          node.label,
          node.role,
          node.ip,
          <Badge tone={node.status}>{node.status}</Badge>
        ])}
      />
      <div className="file-grid">
        <div className="file-chip">{locale === "zh-CN" ? "主机仅显示" : "Master only"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "从机仅显示" : "Slave only"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "全部展示" : "Show all"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "跨机改参" : "Cross-node config"}</div>
      </div>
    </SectionCard>
  );
}

function LocalEmsImportExport({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "导入导出" : "Import / Export"}
      title={locale === "zh-CN" ? "数据导入导出" : "Import / Export"}
    >
      <div className="file-grid">
        <div className="file-chip">YAML {locale === "zh-CN" ? "配置导入" : "Import"}</div>
        <div className="file-chip">YAML {locale === "zh-CN" ? "配置导出" : "Export"}</div>
        <div className="file-chip">CSV {locale === "zh-CN" ? "故障导出" : "Fault Export"}</div>
        <div className="file-chip">CSV {locale === "zh-CN" ? "历史导出" : "History Export"}</div>
      </div>
    </SectionCard>
  );
}

function LocalEmsCustomPoints({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "自定义测点" : "Custom Points"}
      title={locale === "zh-CN" ? "自定义测点列表" : "Custom Point Lists"}
    >
      <DataTable
        columns={[locale === "zh-CN" ? "名称" : "Name", locale === "zh-CN" ? "描述" : "Description", locale === "zh-CN" ? "原始值" : "Raw", locale === "zh-CN" ? "显示值" : "Display", locale === "zh-CN" ? "分类" : "Category"]}
        rows={localEmsPoints.map((point) => [
          point.name,
          point.description,
          point.rawValue,
          point.displayValue,
          point.category
        ])}
      />
      <div className="file-grid">
        <div className="file-chip">{locale === "zh-CN" ? "新建列表" : "New List"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "重命名" : "Rename"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "删除" : "Delete"}</div>
        <div className="file-chip">{locale === "zh-CN" ? "YAML 导出" : "Export YAML"}</div>
      </div>
    </SectionCard>
  );
}

function HistoryPage({ locale }: { locale: Locale }) {
  return (
    <SectionCard
      eyebrow={locale === "zh-CN" ? "历史数据" : "History"}
      title={locale === "zh-CN" ? "历史查询与数据集" : "History & Dataset"}
      actions={<button className="primary-button small">{locale === "zh-CN" ? "查询" : "Query"}</button>}
    >
      <div className="filter-bar">
        <input defaultValue="F01.ESS01.BBMS01.BB.CellVolDatas" />
        <input defaultValue="2026-06-01 00:00:00" />
        <input defaultValue="2026-06-01 23:59:59" />
      </div>
      <div className="chart-placeholder">
        <span>{locale === "zh-CN" ? "历史曲线 / 数据集表格占位" : "Trend chart / dataset table placeholder"}</span>
      </div>
    </SectionCard>
  );
}

function AgentPage({ summary, locale }: { summary: PlatformSummary | null; locale: Locale }) {
  return (
    <div className="page-stack">
      <section className="agent-grid">
        {agentStatusRecords.map((record) => (
          <article className="surface-card" key={record.name}>
            <Badge tone={record.status}>{record.status}</Badge>
            <h3>{record.name}</h3>
            <strong>{record.value}</strong>
            <p className="muted">{record.note}</p>
          </article>
        ))}
      </section>
      <SectionCard
        eyebrow={locale === "zh-CN" ? "Agent 边界" : "Agent Boundary"}
        title={locale === "zh-CN" ? "独立设备接入层" : "Standalone Device Access Layer"}
      >
        <p className="muted">{summary?.agent}</p>
        <ul className="scope-list">
          <li>{locale === "zh-CN" ? "独立进程，不把协议和采集逻辑塞进 Electron" : "Standalone process, protocol and acquisition logic stay out of Electron"}</li>
          <li>{locale === "zh-CN" ? "统一给桌面端、Web、云端提供标准接口" : "Provides standard interfaces for desktop, web and cloud"}</li>
          <li>{locale === "zh-CN" ? "承担设备通信、离线缓存、升级、诊断与日志" : "Handles communication, offline cache, upgrade, diagnostics and logs"}</li>
        </ul>
      </SectionCard>
    </div>
  );
}

function ProductPlaceholder({ product, locale }: { product: "PCS" | "BMS"; locale: Locale }) {
  return (
    <div className="page-stack">
      <SectionCard eyebrow={`${product} Reserved Entry`} title={`${product} ${locale === "zh-CN" ? "入口已预留" : "Entry Reserved"}`}>
        <p className="muted">
          {locale === "zh-CN"
            ? "当前只建设基础跳转和菜单框架，不实现业务页面。后续按统一设备模型和 Agent 接口接入。"
            : "Only routing and menu scaffolding is prepared now. Business pages will be connected later via the unified device model and Agent interface."}
        </p>
      </SectionCard>
      <section className="debug-grid compact-grid">
        {["概览", "设备树", "参数配置", "升级", "日志"].map((item) => (
          <article className="surface-card debug-card placeholder" key={item}>
            <h3>{item}</h3>
            <p className="muted">{locale === "zh-CN" ? "菜单骨架已占位" : "Menu scaffold reserved"}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function Toolbar({
  locale,
  theme,
  onToggleLocale,
  onToggleTheme,
  onLogout
}: {
  locale: Locale;
  theme: ThemeMode;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button className="toolbar-chip" onClick={onToggleLocale}>
          {localeLabels[locale].language}: {locale === "zh-CN" ? "中文" : "English"}
        </button>
        <button className="toolbar-chip" onClick={onToggleTheme}>
          {localeLabels[locale].theme}: {theme === "dark" ? (locale === "zh-CN" ? "深色" : "Dark") : locale === "zh-CN" ? "浅色" : "Light"}
        </button>
      </div>
      <button className="toolbar-chip" onClick={onLogout}>
        {localeLabels[locale].logout}
      </button>
    </div>
  );
}

function Shell({
  summary,
  shellLabel,
  releaseChannel,
  mode,
  onLogout
}: HmiAppProps & { onLogout: () => void }) {
  const defaultDomain = mode === "web" ? "cloud" : "toolkit";
  const [locale, setLocale] = useState<Locale>("zh-CN");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [domain, setDomain] = useState<DomainKey>(defaultDomain);
  const [module, setModule] = useState<ModuleKey>(defaultDomain === "cloud" ? "cloud" : "localems");
  const [current, setCurrent] = useState<ViewKey>("portal");

  const groups = domain === "cloud" ? cloudDomain.modules : toolkitDomain.modules;
  const currentGroup = groups[module];
  const currentItems = currentGroup.items;

  const titleMap = useMemo<Record<string, { title: LocalizedText; subtitle: LocalizedText }>>(
    () => ({
      portal: {
        title: { zh: mode === "web" ? "云端门户首页" : "桌面工作台", en: mode === "web" ? "Cloud Portal Home" : "Desktop Workspace" },
        subtitle: {
          zh: mode === "web" ? "项目、站点、权限、版本统一入口" : "现场运维和 LocalEMS 主入口",
          en: mode === "web" ? "Unified access for projects, sites, permissions and versions" : "Field operations and LocalEMS entry"
        }
      },
      projects: {
        title: { zh: "项目管理", en: "Project Management" },
        subtitle: { zh: "项目、交付范围、版本与负责人", en: "Projects, scope, versions and owners" }
      },
      sites: {
        title: { zh: "站点中心", en: "Site Hub" },
        subtitle: { zh: "厂站、设备树、在线状态与同步情况", en: "Sites, device trees, status and sync" }
      },
      users: {
        title: { zh: "用户权限", en: "Users & Roles" },
        subtitle: { zh: "用户、组织、角色与访问策略", en: "Users, organization, roles and policies" }
      },
      versions: {
        title: { zh: "版本中心", en: "Release Center" },
        subtitle: { zh: "桌面、Web、Agent 与固件版本管理", en: "Desktop, web, Agent and firmware release management" }
      },
      logs: {
        title: { zh: "日志消息", en: "Logs & Messages" },
        subtitle: { zh: "操作审计、告警与消息中心", en: "Audit logs, alarms and messages" }
      },
      localems: {
        title: { zh: "LocalEMS 工作台", en: "LocalEMS Workspace" },
        subtitle: { zh: "实时、参数、控制、历史和调试闭环", en: "Realtime, config, control, history and debug loop" }
      },
      "localems-overview": {
        title: { zh: "概览", en: "Overview" },
        subtitle: { zh: "系统状态与核心指标", en: "System state and key metrics" }
      },
      "localems-status": {
        title: { zh: "状态页面", en: "Status" },
        subtitle: { zh: "全量测点只读展示", en: "Read-only point view" }
      },
      "localems-config": {
        title: { zh: "配置页面", en: "Config" },
        subtitle: { zh: "在线编辑与批量下发", en: "Online edit and batch push" }
      },
      "localems-debug": {
        title: { zh: "调试运维", en: "Debug Ops" },
        subtitle: { zh: "启停、日志、IO、升级与故障示波", en: "Start/stop, logs, IO, upgrade and fault scope" }
      },
      "localems-automation": {
        title: { zh: "自动化测试", en: "Automation" },
        subtitle: { zh: "单步 / 全自动 / 重置", en: "Single step / auto / reset" }
      },
      "localems-cluster": {
        title: { zh: "主从集群管理", en: "Cluster" },
        subtitle: { zh: "主从配置与数据源区分", en: "Master-slave config and source distinction" }
      },
      "localems-import": {
        title: { zh: "数据导入导出", en: "Import / Export" },
        subtitle: { zh: "YAML/CSV 配置管理", en: "YAML/CSV config management" }
      },
      "localems-custom": {
        title: { zh: "自定义测点列表", en: "Custom Point Lists" },
        subtitle: { zh: "轻量化组态", en: "Lightweight configuration" }
      },
      history: {
        title: { zh: "历史与数据集", en: "History & Dataset" },
        subtitle: { zh: "测点历史采样和数据集查询", en: "Historical point sampling and dataset query" }
      },
      debug: {
        title: { zh: "调试运维", en: "Debug Ops" },
        subtitle: { zh: "启停、日志、IO、升级与故障示波", en: "Start/stop, logs, IO, upgrade and fault scope" }
      },
      agent: {
        title: { zh: "Agent 状态", en: "Agent Status" },
        subtitle: { zh: "本地独立进程与设备接入层", en: "Local standalone process and device access layer" }
      },
      pcs: {
        title: { zh: "PCS 入口", en: "PCS Entry" },
        subtitle: { zh: "基础菜单与跳转框架已预留", en: "Menu scaffold reserved" }
      },
      bms: {
        title: { zh: "BMS 入口", en: "BMS Entry" },
        subtitle: { zh: "基础菜单与跳转框架已预留", en: "Menu scaffold reserved" }
      }
    }),
    [mode]
  );

  const switchDomain = (next: DomainKey) => {
    setDomain(next);
    const firstModule = next === "cloud" ? "cloud" : next === "toolkit" ? "localems" : "localems";
    setModule(firstModule);
    const firstItem = (next === "cloud" ? cloudDomain.modules.cloud.items : toolkitDomain.modules.localems.items)[0];
    setCurrent(firstItem.key);
  };

  const switchModule = (next: ModuleKey) => {
    setModule(next);
    const firstItem = groups[next].items[0];
    setCurrent(firstItem.key);
  };

  const currentTitle = titleMap[current]?.title ?? { zh: "ESS", en: "ESS" };
  const currentSubtitle = titleMap[current]?.subtitle ?? { zh: "", en: "" };

  return (
    <div className={`app-shell app-shell-${mode} theme-${theme}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark">ESS</span>
          <div>
            <strong>{locale === "zh-CN" ? "统一平台" : "Unified Platform"}</strong>
            <p>{releaseChannel}</p>
          </div>
        </div>

        <nav className="nav-sections">
          <div className="nav-section">
            <p>{locale === "zh-CN" ? "一级菜单" : "Level 1"}</p>
            <button className={`nav-item ${domain === "toolkit" ? "nav-item-active" : ""}`} onClick={() => switchDomain("toolkit")}>
              <strong>{locale === "zh-CN" ? "工具集" : "Tool Kit"}</strong>
              <span>{locale === "zh-CN" ? "LocalEMS / BMS / PCS" : "LocalEMS / BMS / PCS"}</span>
            </button>
            <button className={`nav-item ${domain === "cloud" ? "nav-item-active" : ""}`} onClick={() => switchDomain("cloud")}>
              <strong>{locale === "zh-CN" ? "云端入口" : "Cloud Entry"}</strong>
              <span>{locale === "zh-CN" ? "项目 / 站点 / 权限" : "Projects / Sites / Access"}</span>
            </button>
          </div>

          <div className="nav-section">
            <p>{locale === "zh-CN" ? "二级菜单" : "Level 2"}</p>
            {Object.entries(groups).map(([key, group]) => (
              <div key={key} className="menu-block">
                <button className={`nav-item nav-item-group ${module === key ? "nav-item-active" : ""}`} onClick={() => switchModule(key as ModuleKey)}>
                  <strong>{group.title}</strong>
                  <span>{group.items[0]?.description}</span>
                </button>
                <div className={`submenu ${module === key ? "submenu-open" : ""}`}>
                  {module === key &&
                    group.items.map((item) => (
                      <button key={item.key} className={`submenu-item ${current === item.key ? "submenu-item-active" : ""}`} onClick={() => setCurrent(item.key)}>
                        <span>{item.label}</span>
                        <em>{item.description}</em>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <button className="logout-button" onClick={onLogout}>
          {localeLabels[locale].logout}
        </button>
      </aside>

      <main className="content">
        <Toolbar
          locale={locale}
          theme={theme}
          onToggleLocale={() => setLocale((value) => (value === "zh-CN" ? "en-US" : "zh-CN"))}
          onToggleTheme={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
          onLogout={onLogout}
        />

        <header className="topbar">
          <div>
            <p className="eyebrow">{shellLabel}</p>
            <h1>{T({ locale, zh: currentTitle.zh, en: currentTitle.en })}</h1>
            <p>{T({ locale, zh: currentSubtitle.zh, en: currentSubtitle.en })}</p>
          </div>
          <div className="topbar-actions">
            <span>{new Date().toLocaleDateString()}</span>
            <button className="ghost-button">{locale === "zh-CN" ? "帮助" : "Help"}</button>
          </div>
        </header>

        {current === "portal" ? <OverviewPanel mode={mode} locale={locale} /> : null}
        {current === "projects" ? <ProjectsPage locale={locale} /> : null}
        {current === "sites" ? <SitesPage locale={locale} /> : null}
        {current === "users" ? <UsersPage locale={locale} /> : null}
        {current === "versions" ? <VersionsPage locale={locale} /> : null}
        {current === "logs" ? <SectionCard eyebrow={locale === "zh-CN" ? "日志消息" : "Logs"} title={locale === "zh-CN" ? "日志消息" : "Logs"}><div className="activity-list">{activityRecords.concat(activityRecords).map((activity, index) => (<div className="activity-item" key={`${activity.id}-${index}`}><span className={`activity-dot activity-${activity.kind}`} /><div><strong>{activity.title}</strong><p>{activity.detail}</p></div><em>{activity.time}</em></div>))}</div></SectionCard> : null}

        {current === "localems" ? <LocalEmsOverview locale={locale} /> : null}
        {current === "localems-overview" ? <LocalEmsOverview locale={locale} /> : null}
        {current === "localems-status" ? <LocalEmsStatus locale={locale} /> : null}
        {current === "localems-config" ? <LocalEmsConfig locale={locale} /> : null}
        {current === "localems-debug" ? <LocalEmsDebug locale={locale} /> : null}
        {current === "localems-automation" ? <LocalEmsAutomation locale={locale} /> : null}
        {current === "localems-cluster" ? <LocalEmsCluster locale={locale} /> : null}
        {current === "localems-import" ? <LocalEmsImportExport locale={locale} /> : null}
        {current === "localems-custom" ? <LocalEmsCustomPoints locale={locale} /> : null}

        {current === "history" ? <HistoryPage locale={locale} /> : null}
        {current === "debug" ? <LocalEmsDebug locale={locale} /> : null}
        {current === "agent" ? <AgentPage summary={summary} locale={locale} /> : null}
        {current === "pcs" ? <ProductPlaceholder product="PCS" locale={locale} /> : null}
        {current === "bms" ? <ProductPlaceholder product="BMS" locale={locale} /> : null}
      </main>
    </div>
  );
}

export function HmiApp({ shellLabel, releaseChannel, summary, mode }: HmiAppProps) {
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return (
      <LoginScreen
        onEnter={() => setAuthenticated(true)}
        shellLabel={shellLabel}
        locale="zh-CN"
      />
    );
  }

  return (
    <Shell
      summary={summary}
      shellLabel={shellLabel}
      releaseChannel={releaseChannel}
      mode={mode}
      onLogout={() => setAuthenticated(false)}
    />
  );
}
