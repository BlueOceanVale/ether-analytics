import Header from "../components/layout/Header.tsx";
import Sidebar from "../components/layout/Sidebar.tsx";
import { useEffect, useState, type ReactNode } from "react";

type SettingItemProps = {
    name: string;
    description: string;
    control: ReactNode;
};

type SettingsState = {
    theme: "Light" | "Dark";
    compactLayout: boolean;
    dateRange: 7 | 30 | 90;
    dateFormat: "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
    chartType: "Line" | "Bar";
    showGridlines: boolean;
    showLegends: boolean;
    currency: "INR" | "USD" | "EUR";
};

const defaultSettings: SettingsState = {
    theme: "Light",
    compactLayout: false,
    dateRange: 7,
    dateFormat: "DD/MM/YYYY",
    chartType: "Line",
    showGridlines: true,
    showLegends: true,
    currency: "INR",
};

function Item({ name, description, control }: SettingItemProps) {
    return (
        <div className="flex flex-col gap-3 border-t border-gray-100 py-4 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="mt-1 text-sm text-gray-600">{description}</p>
            </div>
            <div className="shrink-0">{control}</div>
        </div>
    );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            onClick={() => onChange(!checked)}
            className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${checked ? "bg-blue-600" : "bg-gray-300"}`}
        >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
        </button>
    );
}

export default function Settings() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [saved, setSaved] = useState(false);
    const [settings, setSettings] = useState<SettingsState>(() => {
        try {
            const stored = localStorage.getItem("ether-analytics-settings");
            return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });

    const update = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
        setSettings((current) => ({ ...current, [key]: value }));
        setSaved(false);
    };

    const saveSettings = () => {
        localStorage.setItem("ether-analytics-settings", JSON.stringify(settings));
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2200);
    };

    const resetSettings = () => {
        setSettings(defaultSettings);
        localStorage.removeItem("ether-analytics-settings");
        setSaved(false);
    };

    const inputClass = "w-full min-w-48 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56";

    return (
        <main className="flex min-h-screen">
            <Sidebar isOpen={menuOpen} />

            <div className="min-w-0 flex-1 bg-gray-100/60">
                <Header onMenuClick={() => setMenuOpen((prev) => !prev)} name="Settings" description="Manage your workspace and analytics preferences" />

                <section className="grid grid-cols-1 gap-4 p-4 pb-8 xl:grid-cols-2">
                    <div className="rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)]">
                        <h2 className="mb-2 text-xl font-bold">Appearance</h2>
                        <Item
                            name="Theme"
                            description="Choose a light or dark interface."
                            control={
                                <select
                                    className={inputClass}
                                    value={settings.theme}
                                    onChange={(event) => update("theme", event.target.value as SettingsState["theme"])}
                                >
                                    <option>Light</option>
                                    <option>Dark</option>
                                </select>
                            }
                        />
                        <Item
                            name="Compact layout"
                            description="Reduce spacing to show more analytics at once."
                            control={<Toggle checked={settings.compactLayout} onChange={(value) => update("compactLayout", value)} label="Toggle compact layout" />}
                        />
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)]">
                        <h2 className="mb-2 text-xl font-bold">Date & Time</h2>
                        <Item
                            name="Default date range"
                            description="Choose the initial reporting period."
                            control={
                                <select
                                    className={inputClass}
                                    value={settings.dateRange}
                                    onChange={(event) => update("dateRange", Number(event.target.value) as SettingsState["dateRange"])}
                                >
                                    <option value={7}>7 days</option>
                                    <option value={30}>30 days</option>
                                    <option value={90}>90 days</option>
                                </select>
                            }
                        />
                        <Item
                            name="Date format"
                            description="Choose how dates are displayed."
                            control={
                                <select
                                    className={inputClass}
                                    value={settings.dateFormat}
                                    onChange={(event) => update("dateFormat", event.target.value as SettingsState["dateFormat"])}
                                >
                                    <option>DD/MM/YYYY</option>
                                    <option>MM/DD/YYYY</option>
                                    <option>YYYY-MM-DD</option>
                                </select>
                            }
                        />
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)]">
                        <h2 className="mb-2 text-xl font-bold">Chart Preferences</h2>
                        <Item
                            name="Default chart type"
                            description="Choose the default chart visualization."
                            control={
                                <select
                                    className={inputClass}
                                    value={settings.chartType}
                                    onChange={(event) => update("chartType", event.target.value as SettingsState["chartType"])}
                                >
                                    <option>Line</option>
                                    <option>Bar</option>
                                </select>
                            }
                        />
                        <Item
                            name="Show gridlines"
                            description="Display gridlines on charts."
                            control={<Toggle checked={settings.showGridlines} onChange={(value) => update("showGridlines", value)} label="Toggle gridlines" />}
                        />
                        <Item
                            name="Show legends"
                            description="Display chart legends."
                            control={<Toggle checked={settings.showLegends} onChange={(value) => update("showLegends", value)} label="Toggle legends" />}
                        />
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)]">
                        <h2 className="mb-2 text-xl font-bold">Regional Preferences</h2>
                        <Item
                            name="Currency"
                            description="Choose the currency used for monetary values."
                            control={
                                <select
                                    className={inputClass}
                                    value={settings.currency}
                                    onChange={(event) => update("currency", event.target.value as SettingsState["currency"])}
                                >
                                    <option value="INR">INR — Indian Rupee</option>
                                    <option value="USD">USD — US Dollar</option>
                                    <option value="EUR">EUR — Euro</option>
                                </select>
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)] xl:col-span-2">
                        <button type="button" onClick={resetSettings} className="rounded-xl px-4 py-2.5 font-semibold text-gray-600 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">Reset to defaults</button>
                        <div className="flex items-center gap-3">
                            {saved && <span role="status" className="text-sm font-medium text-green-600">Settings saved</span>}
                            <button type="button" onClick={saveSettings} className="rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white shadow-[0px_2px_6px_rgba(37,99,235,0.25)] transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">Save changes</button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}