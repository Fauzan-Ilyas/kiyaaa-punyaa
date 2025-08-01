import React from 'react';
import WishCard from './WishCard';

const wishes = [
  {
    id: 1,
    author: "ikyy ajaaa",
    message:
      "sehat sehat slaluu yaaa kiyaaaa anak yang bakall suksess some day yang bakall ngebanggain ortunya dengan semuaa prestasinyaa yang imupp, cantiii, pinterr lagii, ngangeninn bangetttt pokoknyaa sempurnaa dehh di mataa akuu kek laguu ituu dengerinn ajaa sndiriii, jaga dirii baik baik yaaa siapin mentalnyaa keknyaa gabakall mulus mulus ajaa tuhh jalannyaa, akuu bakall slaluu adaa kokk buatt kamuuu jadii kaloo butuh sesuatuu bilangg ajaa kaloo akuu bisaa akuu bakall bantuinn kokkk, truss temeninnn akuu jugaa yaaa gaboleee lost contact lagii akuuu gamauuu, kita barengann ngejar impian kitaa masing masing saling support pokoknyaa barengann dehh akuu mauuu mauuu bangettt malahann, kamuu jugaa haruss mauu yaaa akuu maksaaa bangettt bangettt😡 dan impian akuu?? cari tauu ajaa sndirii wleeee",
  },
];

const GallerySection: React.FC = () => {
  return (
    <section className="gallery-bg my-8">
      <h2 className="text-2xl font-semibold text-purple-700 mb-6">for you...</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {wishes.map((wish) => (
          <WishCard key={wish.id} author={wish.author} message={wish.message} />
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
