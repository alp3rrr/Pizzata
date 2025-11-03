import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";

export default function EditableImage({ link, setLink }) {
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch("http://localhost:8080/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Upload failed");
        }

        const data = await response.json();
        setLink(data.url);
        toast.success("Image uploaded successfully!");
      } catch (error) {
        toast.error("Failed to upload image");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      {link ? (
        <Image
          className="rounded-lg w-full h-full mb-1"
          src={link}
          width={250}
          height={250}
          alt={"avatar"}
        />
      ) : (
        <div className="text-center bg-gray-200 p-4 text-gray-500 rounded-lg mb-1">
          No image
        </div>
      )}
      <label>
        <input type="file" className="hidden" onChange={handleFileChange} />
        <span className="block border border-gray-300 rounded-lg p-2 text-center cursor-pointer">
          {loading ? "Uploading..." : "Change image"}
        </span>
      </label>
    </>
  );
}
