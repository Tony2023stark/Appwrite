
import { E164Number } from "libphonenumber-js/core";
import {FormControl,FormDescription,FormField,FormItem,FormLabel,FormMessage,} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { FormFieldType } from '../forms/PatientForms'
// import { pl } from 'zod/locales'
import Image from 'next/image';
import PhoneInput from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Select, SelectContent, SelectTrigger, SelectValue } from "../ui/select";
import {Textarea} from "../ui/textarea"
import {Checkbox} from "../ui/checkbox"


 interface CustomProps {
        control:any,
        fieldType: FormFieldType,
        name?: string,
        label?: string,
        placeholder?: string,
        iconSrc?: string,
        iconAlt?: string,
        disabled?: boolean,
        dateFormat?: string,
        showTimeSelect?: boolean,
        children?: React.ReactNode,
        renderSkeleton?: (field: any) => React.ReactNode,
    }

    const RenderField = ({field, props}:{field:any, props:CustomProps}) =>{
    
    const {fieldType, placeholder, iconSrc, iconAlt, disabled, showTimeSelect, dateFormat,renderSkeleton} = props;
    switch (fieldType) {
        case FormFieldType.INPUT:
            return (
                <div className='flex rounded-md border border-dark-500 bg-dark-400'>
                    {
                        iconSrc && (
                            <div className='flex items-center justify-center px-2'>
                                <Image src={iconSrc} alt={iconAlt || 'icon'} 
                                width={24} height={24} className='ml-2'
                             />
                            </div>
                        )}
                        <FormControl>
                            <Input
                                type='text'
                                placeholder={placeholder || 'Enter your input'}
                                disabled={disabled}
                                {...field}
                                className='shad-input border-0 '
                            />  
                        </FormControl>

                </div>
            );
            case FormFieldType.PHONE_INPUT:
      return (
        <FormControl>
           <PhoneInput
            defaultCountry="GN"
            placeholder={props.placeholder}
            international
            withCountryCallingCode
            value={field.value as E164Number | undefined}
            onChange={field.onChange}
            className="input-phone"
          />
          
        </FormControl>
      );
      case FormFieldType.TEXTAREA:
        return (
          <FormControl>
            <Textarea placeholder={placeholder} {...field} className='shad-textArea resize-none' disabled={props.disabled}/>
          </FormControl>
        )

      case FormFieldType.DATE_PICKER:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          <Image
            src="/assets/icons/calendar.svg"
            height={24}
            width={24}
            alt="user"
            className="ml-2"
          />
          <FormControl>
            <DatePicker 
              showTimeSelect={showTimeSelect ?? false}
              selected={field.value}
              onChange={(date) => field.onChange(date)}
              dateFormat={dateFormat ?? 'MM/dd/yyyy'}
              timeInputLabel="Time:"
              wrapperClassName="date-picker "
             
            />
          </FormControl>
        </div>
      );
      case FormFieldType.SELECT:
        return (

          <FormControl>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
              <SelectTrigger className="shad-select-trigger">
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              </FormControl>
              <SelectContent className='shad-select-content '>
                {props.children}
              </SelectContent>
              </Select>
          </FormControl>
        )

       case FormFieldType.SKELETON:
      return props.renderSkeleton ? props.renderSkeleton(field) : null;
  
      case FormFieldType.CHECKBOX:
        return(
          <FormControl>
            <section className='flex items-center gap-4 '>

            <Checkbox id={props.name} checked={field.value} onCheckedChange={field.onChange} className='border-white'/>
            <label htmlFor={props.name} className='checkbox-label '>
              {props.label}</label>
            </section>
          </FormControl> 
        )
      default:
        break;
    }}

const CustomFormField = (props: CustomProps) => {
    const {control, fieldType, name, label} = props
   
  return (
     <FormField
          control={control}
          name={name || 'name'}
          render={({ field }) => (
            <FormItem className='flex-1'>
              {fieldType !== FormFieldType.CHECKBOX && label && (
                <FormLabel>{label}</FormLabel>
              )}
              <RenderField field={field} props={props}/>
              <FormMessage className='shad-error'/>
            </FormItem>
          )}
        />
  )
}

export default CustomFormField
