export const links = {
    GITHUB: {
        OWNER: "omilang",
        REPO: "omi",
        get URL() {
            return `https://github.com/${this.OWNER}/${this.REPO}`;
        },
    },
    EXTENSION: "https://github.com/omilang/vscode-extension/releases",
}
