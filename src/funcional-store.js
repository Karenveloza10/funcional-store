import { LitElement, html, css } from 'lit';
import styles from './index.css?inline'
export class FuncionalStore extends LitElement {

  static properties = {
    items: { type: Array },
    lastChange: { type: String },
    total: { type: Number }
  };

  constructor() {
    super();
    this.items = [];
    this.lastChange = "Sin cambios aún";
    this.total = 0;

    this.state = { mensaje: "Estado inicial" };

    this.proxy = new Proxy(this.state, {
      set: (obj, prop, value) => {
        obj[prop] = value;
        this.lastChange = `Cambio detectado en "${prop}": ${value}`;
        this.requestUpdate();
        return true;
      }
    });
  }

  static styles = css([styles]);
 
  agregarItem() {
    const nuevo = "Item " + (this.items.length + 1);
    this.items = [...this.items, nuevo];
    this.proxy.mensaje = "Se agregó un item";
  }

  filtrarItems() {
    this.items = this.items.filter((i, index) => (index + 1) % 2 === 0);
    this.proxy.mensaje = "Se filtraron los items";
  }

  totalItems() {
    this.total = this.items.reduce((acc, item) => acc + item.length, 0);
    this.proxy.mensaje = "Se calculó el total";
  }

  async cargarUtil() {
    const modulo = await import('./util-especial.js');
    modulo.utilMensaje(this);
    this.proxy.mensaje = "Se ejecutó import() dinámico";
  }

  render() {
    return html`
     <h1>Probando el componente</h1>
      <h2> Funcional Store </h2>
      <div class="botones">
      <button @click=${this.agregarItem}>Agregar item</button><br>
      <button @click=${this.filtrarItems}>Filtrar items</button><br>
      <button @click=${this.totalItems}>Calcular total</button><br>
      <button @click=${this.cargarUtil}>Cargar Util</button><br>
      </div>
      <h3>Items actuales:</h3>
      <ul>${this.items.map(i = html`<li>${i}</li>`)}</ul>

      <p><strong>Total calculado:</strong> ${this.total}</p>

      <p style="color: blue;">
        Mensaje del Proxy: ${this.lastChange}
      </p>
    `;
  }
}

customElements.define('funcional-store', FuncionalStore);
