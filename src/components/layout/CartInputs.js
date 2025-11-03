export default function CartInputs({addressProps,setAddressProp,disabled=false}) {
    const {name, phone, streetAddress, postalCode, city, country} = addressProps;
    return (
      <>
        <label>Name</label>
        <input
          disabled={disabled}
          type="text" placeholder="Name"
          value={name || ''} onChange={ev => setAddressProp('name', ev.target.value)}
          required/>
        <label>Phone</label>
        <input
          disabled={disabled}
          type="tel" placeholder="Phone number"
          value={phone || ''} onChange={ev => setAddressProp('phone', ev.target.value)}
          pattern="^\+?[1-9]\d{1,14}$"
          title="Phone number must be in international format, e.g., +123456789."
          required/>
        <label>Street address</label>
        <input
          disabled={disabled}
          type="text" placeholder="Street address"
          value={streetAddress || ''} onChange={ev => setAddressProp('streetAddress', ev.target.value)}
        />
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label>Postal code</label>
            <input
              disabled={disabled}
              type="text" placeholder="Postal code"
              value={postalCode || ''} onChange={ev => setAddressProp('postalCode', ev.target.value)}
            />
          </div>
          <div>
            <label>City</label>
            <input
              disabled={disabled}
              type="text" placeholder="City"
              value={city || ''} onChange={ev => setAddressProp('city', ev.target.value)}
            />
          </div>
        </div>
        <label>Country</label>
        <input
          disabled={disabled}
          type="text" placeholder="Country"
          value={country || ''} onChange={ev => setAddressProp('country', ev.target.value)}
        />
      </>
    );
  }