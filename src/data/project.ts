export default interface Project {
    readonly img: string;
    readonly name: string;
    readonly description: string;
    readonly links: Array<{
        readonly name: string;
        readonly svgLink?: string;
    }>;
}
