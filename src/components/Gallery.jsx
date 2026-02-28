import React from 'react'

const photos = [
  {
    url: 'https://flamesimagestorage.blob.core.windows.net/files/01fef502-984b-4f4a-aa17-8865150950bd_1772138973448_prj_j7ly368c/376eea6f-27e9-472e-82a0-86b72f986a73-IMG_4825.jpeg',
    label: 'Fresh Cut Lawn',
  },
  {
    url: 'https://flamesimagestorage.blob.core.windows.net/files/c89dbeea-6951-4932-99fd-a219d7b323a6_1772138973100_prj_j7ly368c/cb299cdc-df8f-47e1-b7b1-4e970f5c3c4a-IMG_4846.jpeg',
    label: 'Mulch Installation',
  },
  {
    url: 'https://flamesimagestorage.blob.core.windows.net/files/6df5d2ab-be29-4928-a2b3-73e2f51b704d_1772138973528_prj_j7ly368c/f39f55db-1f3f-4715-b2a9-6565616e705c-IMG_4847.jpeg',
    label: 'Edging & Bed Work',
  },
  {
    url: 'https://flamesimagestorage.blob.core.windows.net/files/8791498c-040b-438d-bf5f-0750aef1c345_1772138973900_prj_j7ly368c/c74a8ef0-f7db-496e-bac8-85b4e41046e7-IMG_4840.jpeg',
    label: 'Shrub Trimming',
  },
]

export default function Gallery() {
  return (
    <section className="relative" id="gallery">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Photos</h3>
          <p className="text-green-200/80">A look at our work and transformations</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((p, i) => (
            <figure key={i} className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900/40">
              <img src={p.url} alt={p.label} className="w-full h-full object-cover aspect-[4/3]" />
              <figcaption className="p-3 bg-black/40 text-white text-sm">{p.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-6">
          <a href="#estimate" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-lg ring-1 ring-white/20 transition">
            Want your property featured? Get a free estimate
          </a>
        </div>
      </div>
    </section>
  )
}
