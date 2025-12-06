export interface IBirthday {
    /**
     * Display name of the person.
     */
    name: string;
    /**
     * Birthday string from the web part settings.
     * Recommended: "YYYY-MM-DD" (e.g., "2012-03-05").
     * Also supports "MM-DD" (e.g., "03-05") but "age turning"
     * will only be shown if the year is included.
     */
    dateString: string;
    /**
     * Optional icon URL (e.g., 32x32 PNG hosted on Hostek).
     */
    iconUrl?: string;
}
//# sourceMappingURL=IBirthday.d.ts.map