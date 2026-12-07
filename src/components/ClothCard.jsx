import { IonIcon } from '@ionic/react';
import { addCircleOutline, removeCircleOutline, trashOutline } from 'ionicons/icons';

import './ClothCard.css';

const ClothCard = ({ item, inOutfit = false, showDelete = true, onToggleOutfit, onDelete }) => (
  <article className={`clothing-card ${inOutfit ? 'in-outfit' : ''}`}>
    <div className="clothing-photo-wrap">
      <img className="photo" src={item.photo} alt={`Photo of ${item.name}`} />
      {inOutfit && showDelete && <span className="outfit-tag">In outfit</span>}
    </div>

    <div className="clothing-body">
      <h3>{item.name}</h3>
      <p className="clothing-meta">
        {item.type} · {item.genre}
      </p>
      <p className="clothing-details">
        <span className="swatch" style={{ backgroundColor: item.colourHex }} aria-hidden="true" />
        {item.colourName} · Size {item.size}
      </p>

      <div className="clothing-actions">
        <button
          type="button"
          className={`outfit-toggle ${inOutfit ? 'remove' : ''}`}
          onClick={() => onToggleOutfit?.(item)}
          aria-label={inOutfit ? `Remove ${item.name} from outfit` : `Add ${item.name} to outfit`}
        >
          <IonIcon icon={inOutfit ? removeCircleOutline : addCircleOutline} aria-hidden="true" />
          {inOutfit ? 'Remove' : 'Add to outfit'}
        </button>

        {showDelete && (
          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete?.(item)}
            aria-label={`Delete ${item.name}`}
          >
            <IonIcon icon={trashOutline} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  </article>
);

export default ClothCard;
