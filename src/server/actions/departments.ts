"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/server/auth/session";
import { formString } from "@/lib/form";
import { createDepartment, updateDepartment } from "@/server/services/departments";
import { attempt } from "@/server/actions/attempt";

export async function createDepartmentAction(formData: FormData) {
  return attempt(async () => {
    await requireAdmin();
    await createDepartment({
      name: formString(formData, "name") ?? "",
      description: formString(formData, "description"),
    });
    revalidatePath("/departments");
  });
}

// Bound directly to a plain <form>, which has no toast to show a returned error —
// throwing lands on the error page with an ID instead.
export async function updateDepartmentAction(id: string, formData: FormData) {
  await requireAdmin();
  await updateDepartment(id, {
    name: formString(formData, "name") ?? "",
    description: formString(formData, "description"),
  });
  revalidatePath("/departments");
  revalidatePath(`/departments/${id}`);
}
