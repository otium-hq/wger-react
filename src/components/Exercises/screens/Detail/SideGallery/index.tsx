import { Card, CardMedia, Link, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { ExerciseImage, IMAGE_LICENSES } from "@/components/Exercises/models/image";
import { ExerciseVideo } from "@/components/Exercises/models/video";
import React from 'react';

const ImageCredits = ({ image }: { image: ExerciseImage }) => {
    const license = image.licenseId ? IMAGE_LICENSES[image.licenseId] : undefined;
    const credits = [
        { key: "title", text: image.title, url: image.objectUrl },
        { key: "author", text: image.author, url: image.authorUrl },
        { key: "license", text: license?.name, url: license?.url },
    ].filter(credit => credit.text);

    return <Typography variant="caption" component="div" sx={{ px: 1, overflowWrap: "anywhere" }}>
        {credits.map((credit, index) => <React.Fragment key={credit.key}>
            {index > 0 && " · "}
            {credit.url ? <Link href={credit.url}>{credit.text}</Link> : credit.text}
        </React.Fragment>)}
    </Typography>;
};

type SideGalleryProps = {
    mainImage: ExerciseImage | undefined;
    sideImages: ExerciseImage[];
}

export const SideGallery = ({ mainImage, sideImages }: SideGalleryProps) => {

    return (
        (<Grid container spacing={1}>
            {mainImage && <Grid size={12}>
                <Card>
                    <CardMedia
                        component="img"
                        image={mainImage.url}
                        alt=""
                    />
                    <ImageCredits image={mainImage} />
                </Card>
            </Grid>}
            {sideImages.map(img => (
                <Grid key={img.id} size={6}>
                    <Card>
                        <CardMedia
                            component="img"
                            image={img.url}
                            sx={{ height: 120 }}
                            alt=""
                        />
                        <ImageCredits image={img} />
                    </Card>
                </Grid>
            ))}
        </Grid>)
    );
};

type VideoGalleryProps = {
    videos: ExerciseVideo[]
}

export const SideVideoGallery = ({ videos }: VideoGalleryProps) => {

    return (
        (<Grid container spacing={1}>
            {videos.map(video => (
                <Grid key={video.id} size={6}>
                    <Card>
                        <CardMedia
                            component={'video'}
                            src={video.url}
                            sx={{ height: 120 }}
                            controls
                            muted
                            preload="metadata"
                        />
                    </Card>
                </Grid>
            ))}
        </Grid>)
    );
};
