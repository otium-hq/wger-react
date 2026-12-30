import { render, screen } from "@testing-library/react";
import { ExerciseImageAdapter } from "@/components/Exercises/models/image";
import { SideGallery } from "@/components/Exercises/screens/Detail/SideGallery";
import React from "react";
import { describe, expect, test } from "vitest";

const image = (id: number, license: number, author: string, authorUrl = "") => new ExerciseImageAdapter().fromJson({
    id: id,
    uuid: `uuid-${id}`,
    image: `https://example.com/${id}.png`,
    "is_main": id === 1,
    license: license,
    "license_author": author,
    "license_author_url": authorUrl,
});

describe("Test the image gallery of an exercise", () => {
    test("Every image names its author and its license", () => {
        // Act
        render(<SideGallery
            mainImage={image(1, 1, "Everkinetic", "https://example.com/everkinetic")}
            sideImages={[image(2, 2, "Ada")]}
        />);

        // Assert
        expect(screen.getByRole("link", { name: "Everkinetic" })).toHaveAttribute("href", "https://example.com/everkinetic");
        expect(screen.getByRole("link", { name: "CC BY-SA 3.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/3.0/deed.en");
        expect(screen.getByText(/Ada/)).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Ada" })).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: "CC BY-SA 4.0" })).toBeInTheDocument();
    });
});
