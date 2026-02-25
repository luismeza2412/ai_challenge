/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {

  // ── Hashira ──────────────────────────────────────────────────────────────
  'GET /hashira':                       'HashiraController.find',
  'GET /hashira/:key':                  'HashiraController.findOne',
  'GET /hashira/:key/styles':           'HashiraController.styles',
  'GET /hashira/:key/techniques':       'HashiraController.techniques',

  // ── Breathing Styles ─────────────────────────────────────────────────────
  'GET /breathing-styles':              'BreathingStyleController.find',
  'GET /breathing-styles/:key':         'BreathingStyleController.findOne',
  'GET /breathing-styles/:key/techniques': 'BreathingStyleController.techniques',

  // ── Techniques ────────────────────────────────────────────────────────────
  'GET /techniques':                    'TechniqueController.find',
  'GET /techniques/:key':               'TechniqueController.findOne',

  // ── Hunter Route ──────────────────────────────────────────────────────────
  'POST /hunter-route':                 'HunterRouteController.create',
  'GET /hunter-route':                  'HunterRouteController.find',
  'GET /hunter-route/:key':             'HunterRouteController.findOne',

};
