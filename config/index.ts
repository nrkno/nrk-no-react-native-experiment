type Config = {
    nrkUrl: string;
};

const isDevelopment = __DEV__;

const development: Config = {
    nrkUrl: 'https://www.nrk.no?header=off',
};

const production: Config = {
    nrkUrl: 'https://www.nrk.no?header=off',
};

export const config: Config = isDevelopment ? development : production;
