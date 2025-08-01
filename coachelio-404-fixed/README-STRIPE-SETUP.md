# Configuration Stripe pour ELIO

## Étapes d'intégration Stripe

### 1. Création du compte Stripe
1. Allez sur https://stripe.com et créez un compte
2. Activez votre compte avec les informations de votre entreprise
3. Accédez au tableau de bord Stripe

### 2. Configuration des clés API
1. Dans le tableau de bord Stripe, allez dans **Développeurs > Clés API**
2. Copiez votre **Clé publique** et **Clé secrète** (mode test d'abord)
3. Remplacez les valeurs dans `src/api/stripe-config.js`

### 3. Création des produits et prix
1. Dans Stripe, allez dans **Produits**
2. Créez 3 produits pour les plans ELIO :
   - **Plan Basique** : 9.99€/mois
   - **Plan Premium** : 19.99€/mois  
   - **Plan Pro** : 29.99€/mois
3. Copiez les IDs des prix générés et mettez-les à jour dans la configuration

### 4. Configuration des webhooks
1. Allez dans **Développeurs > Webhooks**
2. Ajoutez un endpoint : `https://votre-domaine.com/api/stripe-webhook`
3. Sélectionnez les événements :
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`

### 5. Backend requis
Vous devez implémenter ces endpoints sur votre backend :

```javascript
// POST /api/create-checkout-session
app.post('/api/create-checkout-session', async (req, res) => {
  const { priceId } = req.body;
  
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{
      price: priceId,
      quantity: 1,
    }],
    success_url: `${req.headers.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.headers.origin}/subscription-plans`,
  });
  
  res.json({ id: session.id });
});

// POST /api/create-billing-portal-session
app.post('/api/create-billing-portal-session', async (req, res) => {
  const { customerId } = req.body;
  
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${req.headers.origin}/account`,
  });
  
  res.json({ url: session.url });
});

// POST /api/stripe-webhook
app.post('/api/stripe-webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook signature verification failed.`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      // Fulfill the purchase...
      break;
    case 'customer.subscription.deleted':
      // Handle subscription cancellation...
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({received: true});
});
```

### 6. Variables d'environnement
Créez un fichier `.env` pour votre backend :

```env
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 7. Tests
1. Utilisez les numéros de cartes de test Stripe :
   - Succès : `4242 4242 4242 4242`
   - Échec : `4000 0000 0000 0002`
2. Testez tous les flux de paiement
3. Vérifiez les webhooks dans le tableau de bord Stripe

### 8. Passage en production
1. Activez votre compte Stripe
2. Remplacez les clés de test par les clés de production
3. Mettez à jour les URLs des webhooks
4. Testez une dernière fois avec de vraies cartes

## Sécurité importante
- Ne jamais exposer la clé secrète côté client
- Toujours valider les paiements côté serveur
- Utiliser HTTPS en production
- Vérifier les signatures des webhooks