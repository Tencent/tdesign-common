export type TDesignPreflightOptions = {
  dark?:
    | 'class'
    | 'media'
    | {
        light?: string | string[];
        dark?: string | string[];
      };
};

export interface ThemeColors {
  [key: string]:
    | (ThemeColors & {
        DEFAULT?: string;
      })
    | string;
}

export interface Preflight<Theme = object> {
  layer: string;
  getCSS: (context?: { theme: Theme }) => string | Promise<string>;
}
