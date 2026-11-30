const nameFile = (r) => {
    let images = {}

    r.keys().forEach((key) => {
        const name = key.replace('./', '').replace(/\.[^/.]+$/, '')
        images[name] = r(key)
    })

    return images
}

// Creates an object with title and array of photos
const galleryObject = (name, object) => {
    const newObject = {
        title: name,
        photos: [object['cover']]
    }

    const length = Object.keys(object).length

    for (let i = 1; i < length; i++) {
        if (object[`${i}`]) {
            newObject.photos.push(object[`${i}`])
        }
    }

    return newObject
}

// Import event images
const sv = nameFile(require.context('../images/gallery/School Visit', false, /\.(png|jpe?g|svg)$/));
const ml = nameFile(require.context('../images/gallery/Machine Learning Workshop', false, /\.(png|jpe?g|svg)$/));
const du = nameFile(require.context('../images/gallery/Data Unleashed', false, /\.(png|jpe?g|svg)$/));
const d = nameFile(require.context('../images/gallery/Docker', false, /\.(png|jpe?g|svg)$/));
const pa = nameFile(require.context('../images/gallery/Python Automation', false, /\.(png|jpe?g|svg)$/));
const ud = nameFile(require.context('../images/gallery/UI UX Design', false, /\.(png|jpe?g|svg)$/));
const wd = nameFile(require.context('../images/gallery/Web Development', false, /\.(png|jpe?g|svg)$/));
const pds = nameFile(require.context('../images/gallery/pythonData/', false, /\.(jpg|jpeg|png|svg)$/));
// Gallery collection
const gallery = [
    galleryObject('School Visit', sv),
    galleryObject('Machine Learning', ml),
    galleryObject('Data Unleashed', du),
    galleryObject('Docker', d),
    galleryObject('Python Automation', pa),
    galleryObject('UI UX Design', ud),
    galleryObject('Web Development', wd),
    galleryObject('Python for Data Science', pds)
]

export default gallery;