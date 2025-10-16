import { CheckoutState } from "@/features/checkout/checkout.types";

export const updateCheckoutStateFunction = (user: any, state: any, PersonFields: any, DealFields: any, userDealsFromPipedrive: any, userProduct: any) => {

  const classLocation =
    PersonFields.classLocations.find(
      (e: any) => e.id == user?.pipedrive[PersonFields.fields.classLocation],
    )?.label || ''
  const dateOfBirth = user?.pipedrive[PersonFields.fields.dateOfBirth] || null
  const postcode = user?.pipedrive[PersonFields.fields.postcode] || ''
  const address = user?.pipedrive[PersonFields.fields.address] || ''
  const experienceInfo =
    user?.pipedrive[PersonFields.fields.experienceInfo] || ''
  const spotlightUrl = user?.pipedrive[PersonFields.fields.spotlightUrl] || ''
  const english =
    PersonFields.english.find(
      (e: any) => e.id == user?.pipedrive[PersonFields.fields.english],
    )?.label || ''
  const gender =
    PersonFields.gender.find(
      (e: any) => e.id == user?.pipedrive[PersonFields.fields.gender],
    )?.label || ''
  const disabilities = user?.pipedrive[PersonFields.fields.disabilities] || ''
  const addedInfo = user?.pipedrive[PersonFields.fields.addedInfo] || ''
  const joinReasons = user?.pipedrive[PersonFields.fields.joinReasons] || ''
  const genderInfo = user?.pipedrive[PersonFields.fields.genderInfo] || ''
  const hearAboutUs = userDealsFromPipedrive[0][DealFields.fields.hearAboutUs]
  const hearAboutUsOther =
    userDealsFromPipedrive[0][DealFields.fields.hearAboutUsOther]

  const stateUpdate: CheckoutState = {
    dbId: state.Checkout.dbId,
    personId: state.Checkout.personId,
    dealId: userDealsFromPipedrive[0].id,
    productId: userProduct?.length > 0 ? userProduct[0]?.product_id : null,
    renewProductId: state.Checkout.renewProductId,
    firstName: user?.pipedrive?.first_name,
    lastName: user?.pipedrive?.last_name,
    email: user?.pipedrive?.email[0]?.value,
    emailConfirm: user?.pipedrive?.email[0]?.value,
    telephone: user?.pipedrive?.phone[0]?.value,
    dateOfBirth,
    address,
    postcode,
    classLevel: String(PersonFields.getClassLevel(user.pipedrive) ?? "1"),
    classLocation,
    experienceInfo,
    experienceLevel: experienceInfo ? 'pro' : 'beginner',
    spotlightUrl,
    english,
    disabilities,
    gender,
    genderInfo,
    criminalRecord: '',
    addedInfo,
    joinReasons,
    paymentOption: 'full',
    instalmentTwoDate: '',
    instalmentThreeDate: '',
    termStatus: null,
    termTitle: '',
    termStartDate: '',
    termPriceFull: 0,
    termPriceFullFormatted: '',
    termPriceDeposit: 0,
    termPriceDepositFormatted: '',
    termPriceRemaining: 0,
    termPriceRemainingFormatted: '',
    termPriceInstalment: 0,
    termPriceInstalmentFormatted: '',
    termFullPaymentNow: false,
    termBalanceDueDate: '',
    termNextPayment: '',
    termDepositOption: false,
    recaptcha: '',
    password: '',
    passwordConfirm: '',
    newsletter: 'Yes',
    hearAboutUs,
    hearAboutUsOther,
    terms: false,
  }

  return stateUpdate
};