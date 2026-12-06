import { IoClose } from "react-icons/io5";
import { useAppSelector } from "@/hooks/useAppSelector";
import ComboboxField from "@/UI/form/ComboBoField";
import z from "zod";
import { manualSetAddressSchema } from "@/schema";
import {
  Controller,
  useForm,
  useWatch,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  getCityOptions,
  provinceOptions,
  provinces,
} from "@/constants/iranLocations";
import { useEffect, useRef } from "react";
import AddressField from "@/UI/form/AddressField";
import { useDispatch } from "react-redux";
import DotsSpinner from "@/UI/DotsSpinner";
import { setStep, updateDraft } from "@/store/ui/addressDraftSlice";
import { useQuery } from "@tanstack/react-query";
import { getPositionFromAddressOptions } from "@/api/profileQueries";
import { useDebounce } from "@/hooks/useDebounce";

interface ManualStepProps {
  onClose: () => void;
}

type FormFields = z.infer<typeof manualSetAddressSchema>;

function ManualStep({ onClose }: ManualStepProps) {
  const address = useAppSelector((state) => state.addressDraft);
  const addressDraft = address.draft;
  const dispatch = useDispatch();
  const provinceRef = useRef(addressDraft.province ?? "");

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<FormFields>({
    defaultValues: {
      province: addressDraft.province ?? "",
      city: addressDraft.city ?? "",
      postalCode: addressDraft.postalCode ?? "",
      address: addressDraft.detail ?? "",
    },
    resolver: zodResolver(manualSetAddressSchema),
  });

  const provincesList = provinces.map(provinceOptions);
  const selectedProvince = useWatch({ control, name: "province" });
  const selectedAddress = useWatch({ control, name: "address" });
  const selectedCity = useWatch({ control, name: "city" });
  const citiesList = getCityOptions(selectedProvince ?? "");

  const fullQuery = [selectedProvince, selectedCity, selectedAddress]
    .filter(Boolean)
    .join("، ");
  const debouncedQuery = useDebounce(fullQuery, 500);

  const allFilled = !!selectedProvince && !!selectedCity && !!selectedAddress;
  const isWaiting = fullQuery !== debouncedQuery;

  const { data: positionData, isFetching } = useQuery({
    ...getPositionFromAddressOptions(debouncedQuery),
    enabled: allFilled && !!debouncedQuery,
  });

  useEffect(() => {
    if (provinceRef.current === selectedProvince) return;
    setValue("city", "");
    provinceRef.current = selectedProvince;
  }, [selectedProvince, setValue]);

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    const selectedPositionItem = positionData?.items[0];

    if (!selectedPositionItem) return;

    const position = {
      lat: selectedPositionItem.location.latitude,
      lng: selectedPositionItem.location.longitude,
    };

    dispatch(updateDraft({ ...data, position, detail: data.address }));
    dispatch(setStep("confirmMap"));
  };

  return (
    <div className="text-dark-gray flex flex-col h-full">
      <div className="px-5 pt-6 shrink-0 bg-white">
        <h1 className="text-lg font-semibold border-b text-black border-light-gray pb-6">
          {address.isEditing ? "ویرایش آدرس" : " افزودن آدرس جدید"}
        </h1>
        <button
          onClick={onClose}
          className="cursor-pointer absolute left-4 top-6 text-dark-gray"
        >
          <IoClose size={25} />
        </button>
      </div>

      <div className="flex flex-col gap-3 w-full px-7 py-6 flex-1 min-h-0 overflow-y-auto">
        <form
          id="addressForm"
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-4"
        >
          <Controller
            name="province"
            control={control}
            render={({ field, fieldState }) => (
              <ComboboxField
                id="province"
                label="استان"
                options={provincesList}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="city"
            control={control}
            render={({ field, fieldState }) => (
              <ComboboxField
                id="city"
                label="شهر"
                options={citiesList}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                error={fieldState.error?.message}
              />
            )}
          />

          <AddressField
            {...register("address")}
            className="col-span-2"
            id="address"
            label="آدرس"
            placeholder="مثال: خیابان، کوچه و ..."
            error={errors.address?.message}
          />

          <AddressField
            {...register("plaque")}
            id="plaque"
            label="پلاک"
            optional={true}
            placeholder="_"
            disabled={true}
          />

          <AddressField
            {...register("unit")}
            id="unit"
            label="واحد"
            optional={true}
            placeholder="_"
            disabled={true}
          />

          <AddressField
            className="col-span-2"
            {...register("postalCode")}
            id="postalCode"
            label="کد پستی"
            placeholder="باید 10 رقمی باشد"
            error={errors.postalCode?.message}
          />
        </form>
      </div>
      <div className="p-6 border-t bg-white border-light-gray sticky flex justify-end bottom-0 z-[2000] shadow-[0_-1px_2px_rgba(0,0,0,0.08)]">
        <button
          disabled={isFetching || isSubmitting || isWaiting}
          type="submit"
          form="addressForm"
          className="text-white bg-primary-blue px-2 py-3 rounded-lg w-1/4 max-md:w-2/4 cursor-pointer"
        >
          {isSubmitting ? (
            <div className="py-3 px-2">
              <DotsSpinner />
            </div>
          ) : (
            "تایید و ادامه"
          )}
        </button>
      </div>
    </div>
  );
}

export default ManualStep;
