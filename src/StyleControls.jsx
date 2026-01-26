import "./StyleControls.css";

export default function StyleControls({ settings, setSettings }) {
    const handleInput = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="style-panel-container">
            <h4 className="panel-title">Styl warstwy</h4>
            
            <div className="control-group">
                <label>Kolor:</label>
                <div className="color-input-wrapper">
                    <input 
                        type="color" 
                        name="color" 
                        value={settings.color} 
                        onChange={handleInput} 
                    />
                </div>
            </div>

            <div className="control-group">
                <label>Grubość: {settings.weight}</label>
                <input 
                    type="range" 
                    name="weight" 
                    min="1" 
                    max="15" 
                    value={settings.weight} 
                    onChange={handleInput} 
                    className="modern-slider"
                />
            </div>

            <div className="control-group">
                <label>Przezroczystość: {settings.opacity}</label>
                <input 
                    type="range" 
                    name="opacity" 
                    min="0.1" 
                    max="1" 
                    step="0.1" 
                    value={settings.opacity} 
                    onChange={handleInput} 
                    className="modern-slider"
                />
            </div>
        </div>
    );
}