"use client";

import {
  AlertDialog,
  Button,
} from "@heroui/react";
import { MdDelete } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function DeleteDiologue({ destination }) {
  const router = useRouter();

  const { destinationName, _id } = destination;

  const handleDelete = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/destination/${_id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data?.deletedCount > 0 || data?.success) {
        alert("✅ Deleted successfully!");

        router.refresh();
        router.push("/alldestination");
      } else {
        alert("❌ Delete failed!");
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Something went wrong!");
    }
  };

  return (
    <AlertDialog>
      {/* 🔥 FIX: Trigger */}
      <AlertDialog.Trigger>
        <Button variant="danger">
          <MdDelete className="text-lg" />
          Delete
        </Button>
      </AlertDialog.Trigger>

      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog>
            <AlertDialog.CloseTrigger />

            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Delete project permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>

            <AlertDialog.Body>
              <p>
                This will permanently delete{" "}
                <strong>{destinationName}</strong> and all of its data.
                This action cannot be undone.
              </p>
            </AlertDialog.Body>

            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>

              <Button
                onClick={handleDelete}
                slot="close"
                variant="danger"
              >
                Delete
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}