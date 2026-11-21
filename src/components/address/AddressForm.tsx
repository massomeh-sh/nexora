import { useAppSelector } from "@/hooks/useAppSelector";
import { addAddressSchema } from "@/schema";
import { setStep, updateDraft } from "@/store/ui/addressDraftSlice";
import AddressField from "@/UI/form/AddressField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useDispatch } from "react-redux";
import type z from "zod";

export type FormFields = z.infer<typeof addAddressSchema>;

function AddAddressForm() {
  const addressDraft = useAppSelector((state) => state.addressDraft.draft);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: {
      postalCode: addressDraft.postalCode,
      plaque: "-",
      unit: "-",
    },
    resolver: zodResolver(addAddressSchema),
  });

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    dispatch(updateDraft({ postalCode: data.postalCode }));
    dispatch(setStep("confirm"));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      id="addressForm"
      className="mt-3 w-full text-darkest-gray"
    >
      <div className="grid grid-cols-2 gap-4">
        <AddressField
          {...register("plaque")}
          disabled={true}
          error={errors.plaque?.message}
          id="plaque"
          label="پلاک"
          optional={true}
        />
        <AddressField
          label="واحد"
          {...register("unit")}
          disabled={true}
          id="unit"
          error={errors.unit?.message}
          optional={true}
        />
        <AddressField
          placeholder="باید 10 رقمی باشد"
          label="کد پستی"
          id="postalCode"
          {...register("postalCode")}
          autoComplete="postal-code"
          error={errors.postalCode?.message}
          className="col-span-2"
        />
      </div>
    </form>
  );
}

export default AddAddressForm;
