"use client";

import { AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { WaitListFormValue, waitListSchema } from "../lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";

export default function WaitListForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitListFormValue>({
    resolver: zodResolver(waitListSchema),
  });

  const onSubmit = async (data: WaitListFormValue) => {
    console.log("Data form valid", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Email ${data.email} valid dan siap dikirim`);
  };
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-2 w-full max-w-md mx-auto"
      >
        <div className="text-left">
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-grow">
            <input
              {...register("email")}
              type="email"
              placeholder="Masukkan email anda..."
              className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
          >
            {isSubmitting ? "Memeriksa..." : "Daftar Tunggu"}
          </button>
        </div>
        <div className="flex flex-row items-center gap-2">
          <input {...register("agree")} type="checkbox" className="" />
          <p className="text-white">Syarat dan ketentuan</p>
          {errors.agree && (
            <div className="flex items-center gap-1 text-red-500 text-sm mt-1">
              <AlertCircle size={14} className="shrink-0" />
              <span>{errors.agree.message}</span>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
