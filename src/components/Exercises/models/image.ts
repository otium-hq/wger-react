import { Adapter } from "@/core/lib/Adapter";

export enum ImageStyle {
    LINE_ART = 1,
    THREE_D,
    LOW_POLY,
    PHOTO,
    OTHER,
}

// The licenses every wger server has, by their id
export const IMAGE_LICENSES: Record<number, { name: string, url: string }> = {
    1: { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/deed.en" },
    2: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/deed.en" },
    3: { name: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
    4: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
};

export class ExerciseImage {

    constructor(
        public id: number,
        public uuid: string,
        public url: string,
        public isMain: boolean,

        public title?: string,
        public author?: string,
        public authorUrl?: string,
        public objectUrl?: string,
        public derivativeSourceUrl?: string,
        public style?: number,
        public isAi: boolean = false,
        public licenseId?: number,
    ) {}
}

export class ExerciseImageAdapter implements Adapter<ExerciseImage> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fromJson(item: any): ExerciseImage {
        return new ExerciseImage(
            item.id,
            item.uuid,
            item.image,
            item.is_main,
            item.license_title,
            item.license_author,
            item.license_author_url,
            item.license_object_url,
            item.license_derivative_source_url,
            item.style,
            item.is_ai_generated ?? false,
            item.license,
        );
    }

    // TODO: when uploading an image we have to send the file
    toJson(item: ExerciseImage) {
        return {
            id: item.id,
            image: item.url,
            is_main: item.isMain
        };
    }
}