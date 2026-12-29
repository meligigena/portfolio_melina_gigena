import home from '../assets/projects/prettyodd/home.jpg';
import filters from '../assets/projects/prettyodd/filters.jpg';
import color from '../assets/projects/prettyodd/color.jpg';
import cart from '../assets/projects/prettyodd/cart.jpg';
import mobileCatalog from '../assets/projects/prettyodd/m-catalog.jpg';
import mobileCart from '../assets/projects/prettyodd/m-cart.jpg';

export const prettyOdd = {
  title: { es: 'Pretty Odd — Tienda online de accesorios', en: 'Pretty Odd — Online accessories store' },
  description: { es: 'Tienda web con carrito, pedidos por WhatsApp y panel de administración propio.', en: 'An online store with a cart, WhatsApp orders and its own admin panel.' },
  url: 'https://prettyoddaccesorios.com',
  detailPath: '/proyectos/pretty-odd',
  technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL (Supabase)', 'Drizzle ORM', 'Playwright', 'Vitest', 'Vercel'],
};

const desktop = { width: 2880, height: 1800, pixelRatio: 2 };
const phone = { width: 780, height: 1688, pixelRatio: 2 };
const shot = (src, title, alt, caption, size = desktop) => ({ src, title, alt, caption, ...size });

export const prettyOddHome = shot(home, { es: 'Inicio de Pretty Odd', en: 'Pretty Odd home' }, { es: 'Inicio de Pretty Odd: el nombre de la marca en grande sobre una textura gris de papel arrugado y el botón Ver catálogo.', en: 'Pretty Odd home: the brand name in large letters over a grey crumpled-paper texture, with a button to the catalog.' }, { es: 'Inicio de la tienda.', en: 'The store’s home page.' });

export const prettyOddCatalog = [
  { id: 'filters', label: { es: 'Filtrar', en: 'Filter' }, icon: 'layers', tool: { es: 'Catálogo', en: 'Catalog' }, title: { es: 'Encontrar rápido lo que se busca', en: 'Finding things fast' }, description: { es: 'Se filtra por categoría y por varios materiales a la vez, y se ordena por precio o por más reciente. El link conserva los filtros elegidos, así que se puede compartir esa misma selección.', en: 'Filter by category and by several materials at once, and sort by price or newest. The link keeps the chosen filters, so that exact selection can be shared.' }, capture: shot(filters, { es: 'Catálogo filtrado', en: 'Filtered catalog' }, { es: 'Catálogo de collares con dos materiales marcados en el filtro, acero blanco e hilo, y las fotos de los artículos en una grilla.', en: 'Necklace catalog with two materials ticked in the filter, white steel and cord, and the item photos in a grid.' }, { es: 'Collares de acero blanco o hilo, con los dos filtros activos.', en: 'White steel or cord necklaces, with both filters on.' }) },
  { id: 'color', label: { es: 'Elegir', en: 'Choose' }, icon: 'spark', tool: { es: 'Ficha del artículo', en: 'Item details' }, title: { es: 'El color se elige antes de agregar', en: 'Pick the color before adding' }, description: { es: 'Los artículos que vienen en varios colores piden elegir uno, para que el pedido llegue completo y no haya que volver a preguntar.', en: 'Items that come in several colors ask for one, so the order arrives complete and nobody has to ask again.' }, capture: shot(color, { es: 'Elección de color', en: 'Color choice' }, { es: 'Ficha de la Pulsera Stone con su foto, el precio y cuatro colores para elegir: negra, verde, rosa y celeste.', en: 'Details of the Stone bracelet with its photo, price and four colors to choose from: black, green, pink and light blue.' }, { es: 'Ficha de un artículo con cuatro colores.', en: 'Details of an item with four colors.' }) },
  { id: 'cart', label: { es: 'Pedir', en: 'Order' }, icon: 'cart', tool: { es: 'Carrito', en: 'Cart' }, title: { es: 'El pedido sale ya escrito', en: 'The order is already written' }, description: { es: 'El carrito suma cantidades y total. Al confirmar se abre WhatsApp con el pedido armado, y ahí se coordinan el pago y la entrega.', en: 'The cart adds up quantities and the total. Confirming opens WhatsApp with the order ready to send, and payment and delivery are arranged there.' }, capture: shot(cart, { es: 'Carrito', en: 'Cart' }, { es: 'Carrito con dos anillos, sus cantidades, el total y el botón Confirmar por WhatsApp.', en: 'Cart with two rings, their quantities, the total and a button to confirm on WhatsApp.' }, { es: 'Carrito de ejemplo. No se envió ningún pedido.', en: 'Sample cart. No order was sent.' }) },
];

export const prettyOddFlow = [
  { id: 'choose', icon: 'layers', action: { es: 'Elige', en: 'Choose' }, tool: { es: 'Catálogo', en: 'Catalog' }, detail: { es: 'La persona recorre los artículos, los filtra y ve precios y promociones sin tener que consultarlos.', en: 'Customers browse and filter the items, and see prices and offers without having to ask.' } },
  { id: 'build', icon: 'cart', action: { es: 'Arma', en: 'Build' }, tool: { es: 'Carrito', en: 'Cart' }, detail: { es: 'Suma artículos, define color y cantidad, y ve el total antes de pedir.', en: 'They add items, set color and quantity, and see the total before ordering.' } },
  { id: 'send', icon: 'message', action: { es: 'Envía', en: 'Send' }, tool: 'WhatsApp', detail: { es: 'El mensaje se abre con el pedido ya escrito. Solo falta mandarlo.', en: 'The message opens with the order already written. All that’s left is to send it.' } },
  { id: 'agree', icon: 'pin', action: { es: 'Coordina', en: 'Arrange' }, tool: { es: 'Pago y entrega', en: 'Payment and delivery' }, detail: { es: 'El pago y la entrega se acuerdan en la misma conversación, con el trato directo de siempre.', en: 'Payment and delivery are agreed in the same conversation, with the usual personal touch.' } },
  { id: 'manage', icon: 'database', action: { es: 'Gestiona', en: 'Manage' }, tool: { es: 'Panel privado', en: 'Private panel' }, detail: { es: 'Desde el panel se administran los pedidos, los artículos, los precios y las promociones.', en: 'Orders, items, prices and offers are all managed from the panel.' } },
];

export const prettyOddMobile = [
  shot(mobileCatalog, { es: 'Catálogo en el celular', en: 'Catalog on mobile' }, { es: 'Catálogo en un celular, con anillos en dos columnas, su precio y el botón Agregar.', en: 'Catalog on a phone, with rings in two columns, their prices and an add button.' }, { es: 'Catálogo en el celular.', en: 'Catalog on mobile.' }, phone),
  shot(mobileCart, { es: 'Carrito en el celular', en: 'Cart on mobile' }, { es: 'Carrito en un celular con dos anillos, sus cantidades y el total.', en: 'Cart on a phone with two rings, their quantities and the total.' }, { es: 'Carrito en el celular.', en: 'Cart on mobile.' }, phone),
];
