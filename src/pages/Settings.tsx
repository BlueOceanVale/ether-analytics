import Header from "../components/layout/Header.tsx";
import Sidebar from "../components/layout/Sidebar.tsx";
import { useState, type ReactNode } from "react";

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
    const [savedSettings, setSavedSettings] = useState<SettingsState>(() => {
        try {
            const stored = localStorage.getItem("ether-analytics-settings");
            return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });
    const [settings, setSettings] = useState<SettingsState>(savedSettings);

    const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings);

    const update = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
        setSettings((current) => ({ ...current, [key]: value }));
        setSaved(false);
    };

    const saveSettings = () => {
        localStorage.setItem("ether-analytics-settings", JSON.stringify(settings));
        setSavedSettings(settings);
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2200);
    };

    const resetSettings = () => {
        setSettings(defaultSettings);
        setSavedSettings(defaultSettings);
        localStorage.removeItem("ether-analytics-settings");
        setSaved(false);
    };

    const inputClass = "w-full min-w-48 rounded-xl border border-gray-200 bg-gray-50/80 px-3.5 py-2.5 text-sm font-medium text-gray-900 shadow-sm outline-none transition hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 sm:w-56";

    return (
        <main className="flex min-h-screen">
            <Sidebar isOpen={menuOpen} />

            <div className="min-w-0 flex-1 bg-gray-100/60">
                <Header onMenuClick={() => setMenuOpen((prev) => !prev)} name="Settings" description="Manage your workspace and analytics preferences" />

                <section className="grid grid-cols-1 gap-5 p-4 pb-28 xl:grid-cols-2">
                    <div className="rounded-2xl border border-gray-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                        <div className="mb-1 flex items-center gap-3 border-b border-gray-100 pb-4">
                            <span className="h-8 w-1 rounded-full bg-blue-600" />
                            <h2 className="text-lg font-bold text-gray-950">Appearance</h2>
                        </div>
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

                    <div className="rounded-2xl border border-gray-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                        <div className="mb-1 flex items-center gap-3 border-b border-gray-100 pb-4">
                            <span className="h-8 w-1 rounded-full bg-violet-500" />
                            <h2 className="text-lg font-bold text-gray-950">Date &amp; Time</h2>
                        </div>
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

                    <div className="rounded-2xl border border-gray-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                        <div className="mb-1 flex items-center gap-3 border-b border-gray-100 pb-4">
                            <span className="h-8 w-1 rounded-full bg-emerald-500" />
                            <h2 className="text-lg font-bold text-gray-950">Chart Preferences</h2>
                        </div>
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

                    <div className="rounded-2xl border border-gray-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                        <div className="mb-1 flex items-center gap-3 border-b border-gray-100 pb-4">
                            <span className="h-8 w-1 rounded-full bg-amber-500" />
                            <h2 className="text-lg font-bold text-gray-950">Regional Preferences</h2>
                        </div>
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

                    <div className="fixed bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-[0_8px_30px_rgba(15,23,42,0.14)] backdrop-blur md:left-60 xl:left-60 xl:col-span-2">
                        <button type="button" onClick={resetSettings} className="rounded-xl px-4 py-2.5 font-semibold text-gray-600 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">Reset to defaults</button>
                        <div className="flex items-center gap-3">
                            {saved && <span role="status" className="hidden text-sm font-medium text-green-600 sm:inline">Settings saved</span>}
                            {isDirty && !saved && <span className="hidden text-sm font-medium text-amber-600 sm:inline">Unsaved changes</span>}
                            <button
                                type="button"
                                onClick={saveSettings}
                                disabled={!isDirty && !saved}
                                className="rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white shadow-[0px_2px_6px_rgba(37,99,235,0.25)] transition enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                            >
                                Save changes
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}